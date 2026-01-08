"use strict";

const getFullSlugByDocumentId = require('./getFullSlugByDocumentId');

async function getWithinSearch(ctx, strapi) {
  try {
    const { id } = ctx.params;
    const queryParams = ctx.query;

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

    // Extract query parameters (similar to Strapi's default findMany)
    const {
      locale,
      filters,
      sort,
      populate,
      fields,
      publicationState,
      status,
      pagination,
      ...otherParams
    } = queryParams;

    // Build the query object for strapi.documents().findMany()
    const queryObject = {};

    // Add locale if provided
    if (locale) {
      queryObject.locale = locale;
    }

    // Add filters if provided
    if (filters) {
      queryObject.filters = filters;
    }

    // Add sort if provided, otherwise default to id:asc for consistent ordering
    if (sort) {
      queryObject.sort = sort;
    } 

    // Add populate if provided, ensure parent is included for fullSlug calculation
    // Build populate array for parent hierarchy (up to 10 levels)
    const parentPopulate = [];
    for (let i = 0; i < 10; i++) {
      let parentPath = "parent";
      for (let j = 0; j < i; j++) {
        parentPath += ".parent";
      }
      parentPopulate.push(parentPath);
    }

    if (populate) {
      // Merge user's populate with parent populate
      if (Array.isArray(populate)) {
        queryObject.populate = [...new Set([...populate, ...parentPopulate])];
      } else if (typeof populate === 'object') {
        queryObject.populate = { ...populate, parent: { populate: '*' } };
      } else {
        queryObject.populate = parentPopulate;
      }
    } else {
      queryObject.populate = parentPopulate;
    }

    // Add fields if provided
    if (fields) {
      queryObject.fields = fields;
    }

    // Add publication state if provided
    if (publicationState) {
      queryObject.publicationState = publicationState;
    }

    // Add status if provided
    if (status) {
      queryObject.status = status;
    }

    // Handle pagination - use a high limit to get all results for finding position
    // We need all results to determine next/prev, but we'll respect the user's limit in the response
    const userLimit = pagination?.limit || null;
    const userStart = pagination?.start || 0;
    
    // Fetch with high limit to get all matching pages
    queryObject.limit = 10000;

    // Fetch all matching pages
    const allPages = await strapi.documents("api::page.page").findMany(queryObject);

    // Find the current page index
    const currentIndex = allPages.findIndex(page => page.documentId === id);

    if (currentIndex === -1) {
      ctx.status = 404;
      return {
        data: null,
        error: {
          status: 404,
          name: 'NotFound',
          message: 'Page with specified ID not found in the search results',
          details: {},
        },
      };
    }

    const currentPage = allPages[currentIndex];

    // Determine next and previous pages
    let nextPage = null;
    let previousPage = null;

    if (currentIndex < allPages.length - 1) {
      nextPage = allPages[currentIndex + 1];
    }

    if (currentIndex > 0) {
      previousPage = allPages[currentIndex - 1];
    }

    // Calculate fullSlug for current, next, and previous pages
    const targetLocale = locale || currentPage.locale || 'en';
    
    const currentFullSlug = await getFullSlugByDocumentId(
      strapi, 
      currentPage.documentId, 
      targetLocale, 
      currentPage.siteSection || 'library',
      10
    );

    let nextFullSlug = null;
    if (nextPage) {
      nextFullSlug = await getFullSlugByDocumentId(
        strapi, 
        nextPage.documentId, 
        targetLocale, 
        nextPage.siteSection || 'library',
        10
      );
    }

    let previousFullSlug = null;
    if (previousPage) {
      previousFullSlug = await getFullSlugByDocumentId(
        strapi, 
        previousPage.documentId, 
        targetLocale, 
        previousPage.siteSection || 'library',
        10
      );
    }

    // Prepare the response data
    // Map all pages to simplified format
    const pagesData = allPages.map((page, index) => ({
      documentId: page.documentId,
      id: page.id,
      title: page.title,
      slug: page.slug,
      publishedAt: page.publishedAt,
      locale: page.locale,
      isCurrent: page.documentId === id,
      position: index
    }));

    // If user specified pagination, apply it to the results
    let paginatedPages = pagesData;
    if (userLimit !== null) {
      paginatedPages = pagesData.slice(userStart, userStart + userLimit);
    }

    const response = {
      data: paginatedPages,
      current: {
        documentId: currentPage.documentId,
        title: currentPage.title,
        slug: currentPage.slug,
        fullSlug: currentFullSlug,
        publishedAt: currentPage.publishedAt,
        locale: currentPage.locale
      },
      next: nextPage ? {
        documentId: nextPage.documentId,
        title: nextPage.title,
        slug: nextPage.slug,
        fullSlug: nextFullSlug,
        publishedAt: nextPage.publishedAt,
        locale: nextPage.locale
      } : null,
      previous: previousPage ? {
        documentId: previousPage.documentId,
        title: previousPage.title,
        slug: previousPage.slug,
        fullSlug: previousFullSlug,
        publishedAt: previousPage.publishedAt,
        locale: previousPage.locale
      } : null,
      meta: {
        total: allPages.length,
        currentIndex: currentIndex,
        hasNext: !!nextPage,
        hasPrevious: !!previousPage,
        pagination: {
          start: userStart,
          limit: userLimit || allPages.length,
          pageCount: paginatedPages.length
        }
      }
    };
    //   hasNext: response.meta.hasNext,

    ctx.status = 200;
    return response;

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

module.exports = getWithinSearch;

