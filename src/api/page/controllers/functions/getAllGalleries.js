async function getAllChildren(ctx, strapi) {
  try {
    const { slug, locale } = ctx.query;
    const requestedLocale = locale || 'en';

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
          localizations: true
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
    const uniquePages = allPages.filter((page, index, self) => 
      index === self.findIndex(p => p.documentId === page.documentId)
    );

    ctx.status = 200;
    return {
      data: uniquePages,
      meta: {
        total: uniquePages.length,
        locale: requestedLocale,
        requestedSlug: slug,
        rootRouteId: targetRoute.id,
        englishRouteId: englishRoute.id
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
