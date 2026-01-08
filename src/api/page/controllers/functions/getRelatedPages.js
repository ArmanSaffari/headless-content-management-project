"use strict";

const getFullSlugByDocumentId = require('./getFullSlugByDocumentId');

// Helper function to create ID sets (kept for potential future use)
function toIdSet(arr, key = "documentId") {
  return new Set((arr || []).map(x => x?.[key]).filter(Boolean));
}

/**
 * Calculate tag similarity score between current page and candidate page
 * Uses Jaccard similarity coefficient combined with shared tag count weighting
 * 
 * @param {Array} currentTags - Tags from the current page
 * @param {Array} pageTags - Tags from the candidate page
 * @returns {number} Similarity score (0-2, higher = more similar)
 */
function calculateTagSimilarityScore(currentTags, pageTags) {
  if (!currentTags?.length || !pageTags?.length) return 0;
  
  // Extract and normalize tag names (lowercase, trimmed)
  const currentTagNames = currentTags.map(tag => tag.name?.toLowerCase().trim()).filter(Boolean);
  const pageTagNames = pageTags.map(tag => tag.name?.toLowerCase().trim()).filter(Boolean);
  
  if (!currentTagNames.length || !pageTagNames.length) return 0;
  
  // Calculate Jaccard similarity coefficient: |A ∩ B| / |A ∪ B|
  const currentSet = new Set(currentTagNames);
  const pageSet = new Set(pageTagNames);
  
  const intersection = new Set([...currentSet].filter(x => pageSet.has(x)));
  const union = new Set([...currentSet, ...pageSet]);
  
  const jaccardSimilarity = intersection.size / union.size;
  
  // Weight by the number of shared tags (more shared tags = higher priority)
  const sharedTagsCount = intersection.size;
  const totalCurrentTags = currentTagNames.length;
  
  // Combine Jaccard similarity with shared tag count weighting
  // This gives higher scores to pages with more shared tags while still considering similarity
  const weightedScore = jaccardSimilarity * (1 + sharedTagsCount / totalCurrentTags);
  
  return weightedScore;
}


  /**
   * Get related pages based on tag similarity
   * 
   * Query Parameters:
   * - id (required): documentId of the current page
   * - limit: number of related pages to return (default: 3)
   * - locale: locale for the pages (default: 'en')
   * - sameSection: boolean - if true, only return pages from the same siteSection
   * 
   * @param {Object} ctx - Koa context
   * @param {Object} strapi - Strapi instance
   */
  async function getRelatedPages(ctx, strapi) {
    try {
      const { id } = ctx.params;          // documentId
      const N = Math.max(1, parseInt(ctx.query.limit || "3", 10) || 3);
      const { locale, sameSection } = ctx.query;
      const requestedLocale = locale || 'en';
      const filterBySameSection = sameSection === 'true' || sameSection === true;

      if (!id) {
        ctx.status = 400;
        return {
          data: null,
          error: {
            status: 400,
            name: 'BadRequest',
            message: 'ID parameter is required',
            details: {},
          },
        };
      }

      // 1) Load current page with parent + tags (including tag names)
      const current = await strapi.documents("api::page.page").findOne({
        documentId: id,
        locale: requestedLocale,
        populate: ["parent", "tags"],
      });

      if (!current) {
        ctx.status = 404;
        return {
          data: null,
          error: {
            status: 404,
            name: 'NotFound',
            message: 'Page not found',
            details: {},
          },
        };
      }

    // 2) Build filters for candidate pages
    const baseFilters = {
      documentId: { $ne: current.documentId },
    };

    if (filterBySameSection) {
      baseFilters.siteSection = { $eq: current.siteSection };
    }

    // Fetch candidate pages (all pages or same siteSection only)
    const candidatePages = await strapi.documents("api::page.page").findMany({
      locale: current.locale,
      filters: baseFilters,
      populate: ["tags", "file"],
      limit: 200,
    });

    // Early exit: if candidate pages <= N, return them all (optionally sort by publishedAt desc)
    if (candidatePages.length <= N) {
      const sorted = (candidatePages || []).slice().sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
      
      // Add fullSlug to each page in early exit results
      const sortedWithFullSlug = await Promise.all(
        sorted.map(async (page) => {
          const fullSlug = await getFullSlugByDocumentId(
            strapi,
            page.documentId,
            page.locale,
            page.siteSection
          );
          return {
            ...page,
            fullSlug
          };
        })
      );
      
      ctx.status = 200;
      return {
        data: sortedWithFullSlug, // Will be empty array if no candidate pages found
        meta: {
          pagination: {
            page: 1,
            pageSize: N,
            pageCount: 1,
            total: sortedWithFullSlug.length
          }
        }
      };
    }

    // 3) Rank when we have more than N using tag similarity
    const scored = candidatePages.map(p => {
      const similarityScore = calculateTagSimilarityScore(current.tags, p.tags);
      return { item: p, score: similarityScore };
    });

    // If no candidate pages found or all have score 0, ensure we return empty array gracefully
    if (!scored.length) {
      ctx.status = 200;
      return {
        data: [],
        meta: {
          pagination: {
            page: 1,
            pageSize: N,
            pageCount: 1,
            total: 0
          }
        }
      };
    }

    // tie-breaker: publishedAt desc (newest first)
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const ad = new Date(a.item.publishedAt).getTime() || 0;
      const bd = new Date(b.item.publishedAt).getTime() || 0;
      return bd - ad;
    });

    const topScoredPages = scored.slice(0, N).map(s => s.item);
    
    // Add fullSlug to each page in the results
    const finalResults = await Promise.all(
      topScoredPages.map(async (page) => {
        const fullSlug = await getFullSlugByDocumentId(
          strapi,
          page.documentId,
          page.locale,
          page.siteSection
        );
        return {
          ...page,
          fullSlug
        };
      })
    );

      ctx.status = 200;
      return {
        data: finalResults || [], // Ensure empty array if no results
        meta: {
          pagination: {
            page: 1,
            pageSize: N,
            pageCount: 1,
            total: finalResults?.length || 0
          }
        }
      };

    } catch (error) {
      strapi.log.error(error);

      ctx.status = error.status || 500;
      return {
        data: null,
        error: {
          status: error.status || 500,
          name: error.name || 'InternalServerError',
          message: error.message || 'An unexpected error occurred',
          details: error.details || {},
        },
      };
    }
  }

  module.exports = getRelatedPages;
