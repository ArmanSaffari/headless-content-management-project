// Helper function to parse sort parameter
function parseSortParameter(sortParam) {
  if (!sortParam || typeof sortParam !== 'string') {
    return null;
  }

  // Handle multiple sort fields separated by commas
  const sortFields = sortParam.split(',').map(field => field.trim());
  const sortConfig = [];

  for (const field of sortFields) {
    // Parse field:direction format (e.g., "title:asc", "createdAt:desc")
    const parts = field.split(':');
    const fieldName = parts[0].trim();
    const direction = parts[1] ? parts[1].trim().toLowerCase() : 'asc';

    if (fieldName && (direction === 'asc' || direction === 'desc')) {
      sortConfig.push({
        field: fieldName,
        direction: direction
      });
    }
  }

  return sortConfig.length > 0 ? sortConfig : null;
}

// Helper function to apply sorting to pages
function applySorting(pages, sortConfig) {
  return pages.sort((a, b) => {
    for (const { field, direction } of sortConfig) {
      let aValue = getNestedValue(a, field);
      let bValue = getNestedValue(b, field);

      // Handle different data types
      if (aValue === null || aValue === undefined) aValue = '';
      if (bValue === null || bValue === undefined) bValue = '';

      // Convert to comparable values
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      // Handle dates
      if (field.includes('At') || field.includes('Date')) {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      let comparison = 0;
      if (aValue < bValue) {
        comparison = -1;
      } else if (aValue > bValue) {
        comparison = 1;
      }

      if (comparison !== 0) {
        return direction === 'desc' ? -comparison : comparison;
      }
    }
    return 0;
  });
}

// Helper function to get nested object values
function getNestedValue(obj, path) {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : undefined;
  }, obj);
}

async function getAllChildren(ctx, strapi) {
  try {
    const { slug, locale, search, pagination = {}, populate, sort } = ctx.query;
    const requestedLocale = locale || 'en';
    
    // Parse pagination parameters
    const currentPage = parseInt(pagination.page || 1, 10);
    const limit = parseInt(pagination.pageSize || 25, 10);
    const start = (currentPage - 1) * limit;

    // Validate pagination parameters
    if (currentPage < 1 || limit < 1 || limit > 100) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'Invalid pagination parameters. Page must be >= 1, pageSize must be between 1 and 100',
          details: {},
        },
      };
    }

    // Validate that slug is provided
    if (!slug) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'Slug parameter is required',
          details: {},
        },
      };
    }

    // First, find the English route with the given slug
    const englishRoute = await strapi.documents('api::page-route.page-route').findFirst({
      filters: {
        slug: { $eq: slug },
        locale: { $eq: 'en' }
      },
      populate: {
        localizations: true
      }
    });

    if (!englishRoute) {
      ctx.status = 404;
      return {
        data: null,
        error: {
          status: 404,
          name: 'NotFound',
          message: `Route not found with slug: ${slug}`,
          details: {},
        },
      };
    }

    // If locale is English, use the English route directly
    // If locale is other than English, find the corresponding localized route
    let targetRoute;
    if (requestedLocale === 'en') {
      targetRoute = englishRoute;
    } else {
      // Find the localized version of this route
      const localizedRoute = await strapi.documents('api::page-route.page-route').findFirst({
        filters: {
          documentId: { $eq: englishRoute.documentId },
          locale: { $eq: requestedLocale }
        }
      });

      if (!localizedRoute) {
        ctx.status = 404;
        return {
          data: null,
          error: {
            status: 404,
            name: 'NotFound',
            message: `Route not found for locale: ${requestedLocale}`,
            details: {},
          },
        };
      }

      targetRoute = localizedRoute;
    }

    // Recursive function to collect all pages from a route and its children
    const collectAllPages = async (routeId, allPages = []) => {
      // Get pages from current route
      const routePages = await strapi.documents('api::page.page').findMany({
        filters: {
          parent: { $eq: routeId },
          locale: { $eq: requestedLocale }
        },
        populate: {
          parent: true,
          file: true,
          ...(populate && JSON.parse(populate))
        }
      });

      if (routePages && routePages.length > 0) {
        allPages.push(...routePages);
      }

      // Get children routes
      const childRoutes = await strapi.documents('api::page-route.page-route').findMany({
        filters: {
          parent: { $eq: routeId },
          locale: { $eq: requestedLocale }
        }
      });

      // Recursively process children
      if (childRoutes && childRoutes.length > 0) {
        for (const childRoute of childRoutes) {
          await collectAllPages(childRoute.id, allPages);
        }
      }

      return allPages;
    };

    // Collect all pages recursively
    const allPages = await collectAllPages(targetRoute.id);

    // Remove duplicates based on documentId
    let uniquePages = allPages.filter((page, index, self) => 
      index === self.findIndex(p => p.documentId === page.documentId)
    );

    // Apply sorting - use default sort by start_at:desc if no sort parameter provided
    const sortToUse = sort || 'start_at:desc';
    const sortConfig = parseSortParameter(sortToUse);
    
    if (sortConfig) {
      uniquePages = applySorting(uniquePages, sortConfig);
    } else {
      // Invalid sort parameter
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'Invalid sort parameter. Use format: field:direction (e.g., "title:asc", "createdAt:desc")',
          details: {
            providedSort: sort,
            expectedFormat: 'field:direction or field1:direction1,field2:direction2'
          },
        },
      };
    }

    // Apply search filter if search parameter is provided
    if (search && search.trim()) {
      const searchTerms = search.trim().toLowerCase().split(/\s+/).filter(term => term.length > 0);
      
      uniquePages = uniquePages.filter(page => {
        // Check if any of the search terms match the page content
        return searchTerms.some(term => {
          // Check title
          if (page.title && page.title.toLowerCase().includes(term)) {
            return true;
          }
          
          // Check description
          if (page.description && page.description.toLowerCase().includes(term)) {
            return true;
          }
          
          // Check tags (assuming tags is an array of strings)
          if (page.tags && Array.isArray(page.tags)) {
            return page.tags.some(tag => 
              tag.toLowerCase().includes(term)
            );
          }
          
          return false;
        });
      });
    }

    // Calculate pagination
    const total = uniquePages.length;
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = currentPage < totalPages;
    const hasPreviousPage = currentPage > 1;
    
    // Apply pagination
    const paginatedPages = uniquePages.slice(start, start + limit);

    ctx.status = 200;
    return {
      data: paginatedPages,
      meta: {
        pagination: {
          page: currentPage,
          pageSize: limit,
          pageCount: totalPages,
          total: total,
          hasNextPage,
          hasPreviousPage
        },
        total: paginatedPages.length,
        locale: requestedLocale,
        requestedSlug: slug,
        rootRouteId: targetRoute.id,
        englishRouteId: englishRoute.id,
        searchApplied: search ? true : false,
        searchTerms: search ? search.trim().split(/\s+/).filter(term => term.length > 0) : null,
        populate: populate || null,
        sort: sortToUse,
        sortConfig: sortConfig,
        defaultSortApplied: !sort
      },
      error: null,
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

module.exports = getAllChildren;
