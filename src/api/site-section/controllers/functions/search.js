const Fuse = require('fuse.js');

/**
 * Search Service using Fuse.js for indexing and searching across multiple content types
 * Handles articles, books, materials, series, events, courses, pages, and other content
 */

class SearchService {
  constructor() {
    this.indexes = new Map(); // Store indexes for different content types
    
    // Configurable array of content types to index and search
    this.searchableContentTypes = [
      'article',
      'book', 
      'material',
      'event',
      'course',
      'page',
      'serie',
      'press'
    ];
    
    this.defaultOptions = {
      includeScore: true,
      includeMatches: true,
      threshold: 0.4, // 0 = perfect match, 1 = match anything
      location: 0,
      distance: 100,
      maxPatternLength: 32,
      minMatchCharLength: 2,
      shouldSort: true,
      findAllMatches: false,
      ignoreLocation: true,
      ignoreFieldNorm: false
    };
  }

  /**
   * Get the list of searchable content types
   */
  getSearchableContentTypes() {
    return [...this.searchableContentTypes];
  }

  /**
   * Update the list of searchable content types
   * @param {Array<string>} contentTypes - Array of content type names
   */
  setSearchableContentTypes(contentTypes) {
    if (!Array.isArray(contentTypes)) {
      throw new Error('Content types must be an array');
    }
    this.searchableContentTypes = [...contentTypes];
    return this.searchableContentTypes;
  }

  /**
   * Add a content type to the searchable list
   * @param {string} contentType - Content type name to add
   */
  addSearchableContentType(contentType) {
    if (!this.searchableContentTypes.includes(contentType)) {
      this.searchableContentTypes.push(contentType);
    }
    return this.searchableContentTypes;
  }

  /**
   * Remove a content type from the searchable list
   * @param {string} contentType - Content type name to remove
   */
  removeSearchableContentType(contentType) {
    this.searchableContentTypes = this.searchableContentTypes.filter(type => type !== contentType);
    return this.searchableContentTypes;
  }

  /**
   * Get Fuse.js search configuration for different content types
   */
  getSearchConfig(contentType) {
    const baseKeys = [
      { name: 'title', weight: 0.7 },
      { name: 'description', weight: 0.3 },
      { name: 'slug', weight: 0.5 }
    ];

    const configs = {
      'article': {
        keys: [
          ...baseKeys,
          { name: 'author.name', weight: 0.4 },
          { name: 'category.name', weight: 0.3 },
          { name: 'blocks.content', weight: 0.2 },
          { name: 'SEO.metaTitle', weight: 0.3 },
          { name: 'SEO.metaDescription', weight: 0.2 }
        ]
      },
      'book': {
        keys: [
          ...baseKeys,
          { name: 'author', weight: 0.6 },
          { name: 'categories.title', weight: 0.3 },
          { name: 'genres.title', weight: 0.3 },
          // { name: 'comment', weight: 0.2 },
          // { name: 'comment_written_by', weight: 0.2 }
        ]
      },
      'material': {
        keys: [
          ...baseKeys,
          { name: 'creators', weight: 0.5 },
          { name: 'publisherInstitution', weight: 0.3 },
          { name: 'placeOfPublication', weight: 0.2 },
          { name: 'language', weight: 0.2 },
          { name: 'mediaType', weight: 0.3 }
        ]
      },
      'event': {
        keys: [
          ...baseKeys,
          { name: 'categories.title', weight: 0.4 },
          { name: 'series.title', weight: 0.4 },
          { name: 'blocks.content', weight: 0.3 },
          { name: 'SEO.metaTitle', weight: 0.3 },
          { name: 'SEO.metaDescription', weight: 0.2 },
          { name: 'additional_data', weight: 0.2 },
          { name: 'start_at', weight: 0.1 },
          { name: 'end_at', weight: 0.1 }
        ]
      },
      'course': {
        keys: [
          ...baseKeys,
          { name: 'blocks.content', weight: 0.3 },
          { name: 'SEO.metaTitle', weight: 0.3 },
          { name: 'SEO.metaDescription', weight: 0.2 }
        ]
      },
      'page': {
        keys: [
          ...baseKeys,
          { name: 'blocks.title', weight: 0.3 },
          // { name: 'blocks.content', weight: 0.2 },
          { name: 'SEO.metaTitle', weight: 0.3 },
          { name: 'SEO.metaDescription', weight: 0.2 },
          { name: 'parent.name', weight: 0.2 },
          { name: 'tags.title', weight: 0.2 }
        ]
      },
      'serie': {
        keys: [
          ...baseKeys
        ]
      },
      'press': {
        keys: [
          ...baseKeys,
          { name: 'author.name', weight: 0.4 },
          { name: 'category.title', weight: 0.3 },
          { name: 'blocks.content', weight: 0.3 },
          { name: 'SEO.metaTitle', weight: 0.3 },
          { name: 'SEO.metaDescription', weight: 0.2 }
        ]
      }
    };

    return {
      ...this.defaultOptions,
      keys: configs[contentType]?.keys || baseKeys
    };
  }

  /**
   * Index content for a specific content type
   */
  async indexContent(contentType, strapi, locale = null, siteSection = null) {
    try {
      const config = this.getSearchConfig(contentType);
      
      // Build filters based on parameters
      const filters = {};
      if (siteSection) {
        filters.siteSection = { $eq: siteSection };
      }
      
      // Add publishedAt filter for content that supports draft/publish
      const draftableTypes = ['article', 'book', 'event', 'course', 'page', 'press'];
      if (draftableTypes.includes(contentType)) {
        filters.publishedAt = { $notNull: true };
      }

      // Add deletedAt filter for soft-deleted content
      filters.deletedAt = { $null: true };

      const populate = this.getPopulateConfig(contentType);

      // Try strapi.db.query first, fallback to strapi.documents
      let documents;
      try {
        // Convert filters to strapi.db.query format
        const dbFilters = {
          ...filters,
          locale: locale || 'en'
        };
        
        // Convert populate to strapi.db.query format
        const dbPopulate = {};
        if (populate) {
          Object.keys(populate).forEach(key => {
            if (populate[key] === true) {
              dbPopulate[key] = true;
            }
          });
        }
        
        documents = await strapi.db.query(`api::${contentType}.${contentType}`).findMany({
          where: dbFilters,
          populate: dbPopulate
        });
      } catch (dbError) {
        // Fallback to strapi.documents
        documents = await strapi.documents(`api::${contentType}.${contentType}`).findMany({
          filters,
          locale,
          populate
        });
      }

      // Process documents for search indexing
      const processedDocuments = documents.map(doc => this.processDocumentForSearch(doc, contentType));
      
      const fuse = new Fuse(processedDocuments, config);
      
      // Store index with a unique key
      const indexKey = `${contentType}-${locale || 'default'}-${siteSection || 'all'}`;
      this.indexes.set(indexKey, {
        fuse,
        documents: processedDocuments,
        lastUpdated: new Date(),
        contentType,
        locale,
        siteSection
      });

      return {
        success: true,
        indexed: processedDocuments.length,
        contentType,
        locale,
        siteSection
      };
    } catch (error) {
      throw new Error(`Failed to index ${contentType}: ${error.message}`);
    }
  }

  /**
   * Get populate configuration for different content types
   */
  getPopulateConfig(contentType) {
    const configs = {
      'article': {
        author: true,
        category: true,
        blocks: true,
        SEO: true
      },
      'book': {
        categories: true,
        genres: true
      },
      'event': {
        categories: true,
        series: true,
        blocks: true,
        SEO: true
      },
      'page': {
        blocks: true,
        SEO: true,
        parent: true,
        tags: true
      },
      'course': {
        blocks: true,
        SEO: true
      },
      'press': {
        author: true,
        category: true,
        blocks: true,
        SEO: true
      }
    };

    return configs[contentType] || {};
  }

  /**
   * Process document for search indexing - flatten nested objects and extract searchable text
   */
  processDocumentForSearch(document, contentType) {
    const processed = {
      id: document.id,
      documentId: document.documentId,
      contentType,
      title: document.title,
      description: document.description,
      slug: document.slug,
      locale: document.locale,
      siteSection: document.siteSection || null,
      publishedAt: document.publishedAt,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt
    };

    // Add content-type specific fields
    switch (contentType) {
      case 'article':
        processed.author = document.author;
        processed.category = document.category;
        processed.blocks = this.extractBlocksContent(document.blocks);
        processed.SEO = document.SEO;
        break;
      
      case 'book':
        processed.author = document.author;
        processed.categories = document.categories;
        processed.genres = document.genres;
        processed.comment = document.comment;
        processed.comment_written_by = document.comment_written_by;
        processed.siteSection = document.siteSection;
        break;
      
      case 'material':
        processed.creators = document.creators;
        processed.publisherInstitution = document.publisherInstitution;
        processed.placeOfPublication = document.placeOfPublication;
        processed.language = document.language;
        processed.mediaType = document.mediaType;
        processed.siteSection = document.siteSection;
        break;
      
      case 'event':
        processed.categories = document.categories;
        processed.series = document.series;
        processed.blocks = this.extractBlocksContent(document.blocks);
        processed.SEO = document.SEO;
        processed.additional_data = document.additional_data;
        processed.start_at = document.start_at;
        processed.end_at = document.end_at;
        processed.external_source = document.external_source;
        processed.siteSection = document.siteSection;
        break;
      
      case 'course':
        processed.blocks = this.extractBlocksContent(document.blocks);
        processed.SEO = document.SEO;
        processed.siteSection = document.siteSection;
        break;
      
      case 'page':
        processed.blocks = {
          content: this.extractBlocksContent(document.blocks),
          title: this.extractBlocksTitles(document.blocks)
        };
        processed.SEO = document.SEO;
        processed.parent = document.parent;
        processed.tags = document.tags;
        processed.start_at = document.start_at;
        processed.end_at = document.end_at;
        processed.siteSection = document.siteSection;
        break;
      
      case 'press':
        processed.author = document.author;
        processed.category = document.category;
        processed.blocks = this.extractBlocksContent(document.blocks);
        processed.SEO = document.SEO;
        processed.siteSection = document.siteSection;
        break;
    }

    return processed;
  }

  /**
   * Extract searchable text content from dynamic zone blocks
   */
  extractBlocksContent(blocks) {
    if (!blocks || !Array.isArray(blocks)) return '';
    
    return blocks.map(block => {
      switch (block.__component) {
        case 'shared.rich-text':
          return this.stripHtml(block.body || '');
        case 'shared.quote':
          return `${block.title || ''} ${block.body || ''}`;
        case 'shared.cta':
          return `${block.title || ''} ${block.text || ''}`;
        case 'shared.accordion':
          return block.items?.map(item => `${item.title || ''} ${this.stripHtml(item.content || '')}`).join(' ') || '';
        default:
          return block.title || block.text || block.content || '';
      }
    }).join(' ');
  }

  /**
   * Extract searchable titles from dynamic zone blocks
   */
  extractBlocksTitles(blocks) {
    if (!blocks || !Array.isArray(blocks)) return '';
    
    return blocks.map(block => {
      switch (block.__component) {
        case 'shared.rich-text':
          return block.title || '';
        case 'shared.quote':
          return block.title || '';
        case 'shared.cta':
          return block.title || '';
        case 'shared.accordion':
          return block.title || '';
        default:
          return block.title || '';
      }
    }).filter(title => title.trim()).join(' ');
  }

  /**
   * Strip HTML tags from content
   */
  stripHtml(html) {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').trim();
  }

  /**
   * Calculate date-based relevance score for events
   * @param {string|Date} eventDate - The event start date
   * @returns {number} - Score multiplier (higher = more relevant)
   */
  calculateDateRelevance(eventDate) {
    if (!eventDate) return 1; // No date penalty
    
    const now = new Date();
    const eventDateTime = new Date(eventDate);
    
    // If event date is invalid, no penalty
    if (isNaN(eventDateTime.getTime())) return 1;
    
    const timeDifferenceMs = eventDateTime.getTime() - now.getTime();
    const daysDifference = timeDifferenceMs / (1000 * 60 * 60 * 24);
    
    if (daysDifference >= 0) {
      // Future events - more relevant if closer to now
      // Events today to 30 days out get full relevance (1.0)
      // Events 30-90 days out get slightly reduced relevance
      // Events beyond 90 days get more reduced relevance
      if (daysDifference <= 30) {
        return 1.2; // Boost upcoming events
      } else if (daysDifference <= 90) {
        return 1.0; // Normal relevance
      } else if (daysDifference <= 365) {
        return 0.8; // Slightly reduced
      } else {
        return 0.6; // Much future events
      }
    } else {
      // Past events - less relevant the further in the past
      const daysPast = Math.abs(daysDifference);
      if (daysPast <= 7) {
        return 0.9; // Recently past events still quite relevant
      } else if (daysPast <= 30) {
        return 0.7; // Last month
      } else if (daysPast <= 90) {
        return 0.5; // Last 3 months
      } else if (daysPast <= 365) {
        return 0.3; // Last year
      } else {
        return 0.1; // Very old events
      }
    }
  }

  /**
   * Search across content types
   */
  async search(query, options = {}) {
    const {
      contentTypes = this.searchableContentTypes,
      locale = null,
      siteSection = null,
      limit = 20,
      pagination = null,
      threshold = null,
      sameSection = false
    } = options;

    // Handle pagination parameters
    let page = 1;
    let pageSize = limit;
    
    if (pagination) {
      page = Math.max(1, parseInt(pagination.page) || 1);
      pageSize = Math.max(1, Math.min(100, parseInt(pagination.pageSize) || 20)); // Max 100 per page
    }

    try {
      const results = [];
      
      for (const contentType of contentTypes) {
        const indexKey = `${contentType}-${locale || 'default'}-${siteSection || 'all'}`;
        const indexData = this.indexes.get(indexKey);
        
        if (!indexData) {
          // Try to create index if it doesn't exist
          await this.indexContent(contentType, options.strapi, locale, siteSection);
          const newIndexData = this.indexes.get(indexKey);
          if (!newIndexData) continue;
        }

        const index = this.indexes.get(indexKey);
        if (!index) continue;

        // Override threshold if provided
        if (threshold !== null) {
          index.fuse.options.threshold = threshold;
        }

        // Search with a higher limit to ensure we have enough results for pagination
        const searchLimit = Math.max(pageSize * page * contentTypes.length, 100);
        const searchResults = index.fuse.search(query, { limit: searchLimit });
        
        // Add content type to results and apply date-based scoring for events
        const typedResults = searchResults.map(result => {
          let adjustedScore = result.score;
          
          // Apply date-based scoring for events
          if (result.item.contentType === 'event' && result.item.start_at) {
            const dateRelevance = this.calculateDateRelevance(result.item.start_at);
            adjustedScore = result.score * (2 - dateRelevance); // Lower score is better in Fuse.js
          }
          
          return {
            ...result,
            score: adjustedScore,
            originalScore: result.score, // Keep original for debugging
            item: {
              ...result.item,
              contentType: result.item.contentType,
              siteSection: result.item.siteSection
            }
          };
        });
        
        results.push(...typedResults);
      }

      // Sort all results by score (lower is better in Fuse.js)
      results.sort((a, b) => a.score - b.score);
      
      // Filter by sameSection if requested
      let filteredResults = results;
      if (sameSection && siteSection) {
        filteredResults = results.filter(result => 
          result.item.siteSection === siteSection
        );
      }

      // Calculate pagination
      const total = filteredResults.length;
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const paginatedResults = filteredResults.slice(start, end);
      const pageCount = Math.ceil(total / pageSize);
      
      return {
        success: true,
        query,
        results: paginatedResults,
        pagination: {
          page,
          pageSize,
          pageCount,
          total
        },
        meta: {
          totalBeforeFilter: results.length,
          searchOptions: {
            contentTypes,
            locale,
            siteSection,
            threshold,
            sameSection
          }
        }
      };
    } catch (error) {
      throw new Error(`Search failed: ${error.message}`);
    }
  }

  /**
   * Get search suggestions/autocomplete
   */
  async getSuggestions(query, options = {}) {
    const {
      contentTypes = this.searchableContentTypes.slice(0, 4), // Default to first 4 content types
      locale = null,
      siteSection = null,
      limit = 5,
      pagination = null,
      sameSection = false
    } = options;

    const searchResults = await this.search(query, {
      ...options,
      contentTypes,
      locale,
      siteSection,
      limit,
      threshold: 0.2, // More strict for suggestions
      sameSection
    });

    // Extract unique titles for suggestions
    const suggestions = searchResults.results
      .map(result => ({
        title: result.item.title,
        contentType: result.item.contentType,
        siteSection: result.item.siteSection,
        score: result.score
      }))
      .filter((suggestion, index, self) => 
        index === self.findIndex(s => s.title === suggestion.title)
      );

    return {
      success: true,
      query,
      suggestions
    };
  }

  /**
   * Reindex all content types
   */
  async reindexAll(strapi, locale = null, siteSection = null) {
    const results = [];

    for (const contentType of this.searchableContentTypes) {
      try {
        const result = await this.indexContent(contentType, strapi, locale, siteSection);
        results.push(result);
      } catch (error) {
        results.push({
          success: false,
          contentType,
          error: error.message
        });
      }
    }

    return {
      success: true,
      results,
      totalIndexes: this.indexes.size
    };
  }

  /**
   * Clear all indexes
   */
  clearIndexes() {
    this.indexes.clear();
    return { success: true, message: 'All search indexes cleared' };
  }

  /**
   * Get index status
   */
  getIndexStatus() {
    const status = [];
    
    for (const [key, data] of this.indexes.entries()) {
      status.push({
        key,
        contentType: data.contentType,
        locale: data.locale,
        siteSection: data.siteSection,
        documentCount: data.documents.length,
        lastUpdated: data.lastUpdated
      });
    }

    return {
      success: true,
      totalIndexes: this.indexes.size,
      searchableContentTypes: this.searchableContentTypes,
      indexes: status
    };
  }

  async testIndexing(contentType, strapi, locale = null, siteSection = null) {
    try {
      const testQuery = await strapi.db.query(`api::${contentType}.${contentType}`).findMany({
        limit: 5
      });
      
      const filters = {};
      if (siteSection) filters.siteSection = { $eq: siteSection };
      
      const draftableTypes = ['article', 'book', 'event', 'course', 'page', 'press'];
      if (draftableTypes.includes(contentType)) {
        filters.publishedAt = { $notNull: true };
      }
      filters.deletedAt = { $null: true };
      
      const filteredQuery = await strapi.db.query(`api::${contentType}.${contentType}`).findMany({
        where: filters,
        limit: 5
      });
      
      const result = await this.indexContent(contentType, strapi, locale, siteSection);
      
      return result;
    } catch (error) {
      throw error;
    }
  }
}

// Create singleton instance
const searchService = new SearchService();

/**
 * Main search function for use in controllers
 */
async function search(ctx, strapi) {
  try {
    const { 
      q: query, 
      types: contentTypes, 
      locale, 
      siteSection,
      limit = 20,
      threshold,
      autoIndex = true,
      sameSection = false,
      pagination
    } = ctx.query;

    if (!query || query.trim().length < 2) {
      return ctx.badRequest("Search query must be at least 2 characters long.");
    }

    // Parse pagination parameters
    let paginationOptions = null;
    if (pagination) {
      paginationOptions = {
        page: pagination.page,
        pageSize: pagination.pageSize
      };
    }

    const searchOptions = {
      strapi,
      contentTypes: contentTypes ? contentTypes.split(',') : undefined,
      locale,
      siteSection,
      limit: parseInt(limit),
      pagination: paginationOptions,
      threshold: threshold ? parseFloat(threshold) : null,
      sameSection: sameSection === 'true' || sameSection === true
    };

    // Auto-index if requested and no indexes exist
    if (autoIndex) {
      const statusResult = searchService.getIndexStatus();
      if (statusResult.totalIndexes === 0) {
        await searchService.reindexAll(strapi, locale, siteSection);
      }
    }

    const results = await searchService.search(query.trim(), searchOptions);

    ctx.status = 200;
    ctx.body = {
      data: results
    };
  } catch (error) {
    strapi.log.error(error);

    ctx.status = error.status || 500;
    ctx.body = {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
      },
    };
  }
}

/**
 * Get search suggestions
 */
async function getSuggestions(ctx, strapi) {
  try {
    const { 
      q: query, 
      types: contentTypes, 
      locale, 
      siteSection,
      limit = 5,
      sameSection = false,
      pagination
    } = ctx.query;

    if (!query || query.trim().length < 1) {
      return ctx.badRequest("Query is required for suggestions.");
    }

    // Parse pagination parameters for suggestions
    let paginationOptions = null;
    if (pagination) {
      paginationOptions = {
        page: pagination.page,
        pageSize: pagination.pageSize
      };
    }

    const suggestions = await searchService.getSuggestions(query.trim(), {
      strapi,
      contentTypes: contentTypes ? contentTypes.split(',') : undefined,
      locale,
      siteSection,
      limit: parseInt(limit),
      pagination: paginationOptions,
      sameSection: sameSection === 'true' || sameSection === true
    });

    ctx.status = 200;
    ctx.body = {
      data: suggestions
    };
  } catch (error) {
    strapi.log.error(error);

    ctx.status = error.status || 500;
    ctx.body = {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
      },
    };
  }
}

/**
 * Reindex content
 */
async function reindex(ctx, strapi) {
  try {
    const { locale, siteSection, types: contentTypes } = ctx.query;

    let results;
    if (contentTypes) {
      // Reindex specific content types
      const types = contentTypes.split(',');
      results = [];
      for (const contentType of types) {
        try {
          const result = await searchService.indexContent(contentType, strapi, locale, siteSection);
          results.push(result);
        } catch (error) {
          results.push({
            success: false,
            contentType,
            error: error.message
          });
        }
      }
      results = { success: true, results };
    } else {
      // Reindex all content types
      results = await searchService.reindexAll(strapi, locale, siteSection);
    }

    ctx.status = 200;
    ctx.body = {
      data: results
    };
  } catch (error) {
    strapi.log.error(error);

    ctx.status = error.status || 500;
    ctx.body = {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
      },
    };
  }
}

/**
 * Get search index status
 */
async function getIndexStatus(ctx, strapi) {
  try {
    const status = searchService.getIndexStatus();

    ctx.status = 200;
    ctx.body = {
      data: status
    };
  } catch (error) {
    strapi.log.error(error);

    ctx.status = error.status || 500;
    ctx.body = {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
      },
    };
  }
}

/**
 * Manage searchable content types
 */
async function manageContentTypes(ctx, strapi) {
  try {
    const { action, contentTypes, contentType } = ctx.request.body;

    let result;
    switch (action) {
      case 'get':
        result = {
          success: true,
          searchableContentTypes: searchService.getSearchableContentTypes()
        };
        break;
      
      case 'set':
        if (!contentTypes || !Array.isArray(contentTypes)) {
          return ctx.badRequest("contentTypes array is required for 'set' action");
        }
        result = {
          success: true,
          searchableContentTypes: searchService.setSearchableContentTypes(contentTypes)
        };
        break;
      
      case 'add':
        if (!contentType) {
          return ctx.badRequest("contentType is required for 'add' action");
        }
        result = {
          success: true,
          searchableContentTypes: searchService.addSearchableContentType(contentType)
        };
        break;
      
      case 'remove':
        if (!contentType) {
          return ctx.badRequest("contentType is required for 'remove' action");
        }
        result = {
          success: true,
          searchableContentTypes: searchService.removeSearchableContentType(contentType)
        };
        break;
      
      default:
        return ctx.badRequest("Invalid action. Use 'get', 'set', 'add', or 'remove'");
    }

    ctx.status = 200;
    ctx.body = {
      data: result
    };
  } catch (error) {
    strapi.log.error(error);

    ctx.status = error.status || 500;
    ctx.body = {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
      },
    };
  }
}

module.exports = {
  search,
  getSuggestions,
  reindex,
  getIndexStatus,
  manageContentTypes,
  searchService // Export service for direct use if needed
};
