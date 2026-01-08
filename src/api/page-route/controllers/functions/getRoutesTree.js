// Helper function to build full slug for a route
async function buildFullSlug(routeId, siteSection, strapi, locale) {
    const slugParts = [];
    let currentRouteId = routeId;

    // Traverse up the parent chain to build the slug
    while (currentRouteId) {
        const currentRoute = await strapi.documents('api::page-route.page-route').findOne({
            documentId: currentRouteId,
            populate: {
                parent: true
            },
            locale: locale,
        });

        if (!currentRoute) break;

        slugParts.unshift(currentRoute.slug);
        currentRouteId = currentRoute.parent?.documentId || currentRoute.parent?.id || null;
    }

    // Prepend site section if it's not "library"
    if (siteSection && siteSection.toLowerCase() !== 'library') {
        slugParts.unshift(siteSection);
    }

    return '/' + slugParts.join('/');
}

// Helper function to recursively build populate object for nested children
function buildNestedPopulate(maxDepth, currentDepth = 0) {
    if (currentDepth >= maxDepth) {
        return {
            localizations: true
        };
    }

    return {
        localizations: true,
        children: {
            populate: buildNestedPopulate(maxDepth, currentDepth + 1)
        }
    };
}

// Recursive function to add fullSlug to route and all its children
async function addFullSlugToRoutes(routes, siteSection, strapi, locale) {
    const routesWithSlug = [];

    for (const route of routes) {
        const routeWithSlug = {
            ...route,
            fullSlug: await buildFullSlug(route.documentId || route.id, siteSection, strapi, locale)
        };

        // Recursively process children if they exist
        if (route.children && route.children.length > 0) {
            routeWithSlug.children = await addFullSlugToRoutes(route.children, siteSection, strapi, locale);
        }

        routesWithSlug.push(routeWithSlug);
    }

    return routesWithSlug;
}

async function getRoutesTree(ctx, strapi) {
    try {
        const { locale } = ctx.request.query;
        const { siteSection } = ctx.params;

        if (!siteSection) {
            return ctx.badRequest("Site section is required");
        }

        const maxDepth = 10;

        // Fetch root routes (routes with no parent) for the site section
        const rootRoutes = await strapi.documents('api::page-route.page-route').findMany({
            filters: {
                siteSection: {
                    $eq: siteSection
                },
                parent: {
                    $null: true
                }
            },
            populate: buildNestedPopulate(maxDepth),
            locale: locale,
        });

        // Add fullSlug to all routes in the tree
        const routesTree = await addFullSlugToRoutes(rootRoutes, siteSection, strapi, locale);

        ctx.status = 200;
        ctx.body = {
            data: routesTree,
            meta: {
                siteSection: siteSection,
                locale: locale || 'en',
                maxDepth: maxDepth
            }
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

module.exports = getRoutesTree;

