const { applyStatusFilter, addStatusToPages } = require('./pageStatusHelpers');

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

// Helper function to build full slug for a page
async function buildPageFullSlug(page, siteSection, strapi, locale) {
    if (!page.parent) {
        // Page has no parent route
        return '/' + (page.slug || '');
    }

    // Get the parent route's full slug
    const parentRouteId = page.parent.documentId || page.parent.id || page.parent;
    const parentSlug = await buildFullSlug(parentRouteId, siteSection, strapi, locale);
    
    // Append page slug to parent route slug
    return parentSlug + '/' + (page.slug || '');
}

// Recursive function to get all descendant route IDs
async function getAllDescendantRouteIds(routeIds, strapi, locale) {
    const allDescendants = new Set(routeIds);
    let currentLevel = [...routeIds];

    while (currentLevel.length > 0) {
        const children = await strapi.documents('api::page-route.page-route').findMany({
            filters: {
                parent: {
                    documentId: {
                        $in: currentLevel
                    }
                }
            },
            locale: locale,
        });

        if (children.length === 0) break;

        const childIds = children.map(child => child.documentId || child.id);
        childIds.forEach(id => allDescendants.add(id));
        currentLevel = childIds;
    }

    return Array.from(allDescendants);
}

async function getPagesByRouteInclude(ctx, strapi) {
    try {
        const { locale, filters = {}, sort, pagination, populate, routes = [], status } = ctx.request.query;
        const { siteSection } = ctx.params;

        if (!siteSection) {
            return ctx.badRequest("Site section is required as a URL parameter");
        }

        // Parse routes if it's a string (in case it comes as a single value)
        const routeIdentifiers = Array.isArray(routes) ? routes : (routes ? [routes] : []);

        if (routeIdentifiers.length === 0) {
            return ctx.badRequest("At least one route name, slug, or ID is required in the 'routes' query parameter");
        }

        // First, resolve route identifiers (could be names, slugs, or IDs) to document IDs
        const resolvedRoutes = await strapi.documents('api::page-route.page-route').findMany({
            filters: {
                siteSection: {
                    $eq: siteSection
                },
                $or: [
                    { name: { $in: routeIdentifiers } },
                    { slug: { $in: routeIdentifiers } },
                    { documentId: { $in: routeIdentifiers } }
                ]
            },
            locale: locale,
        });

        if (resolvedRoutes.length === 0) {
            return ctx.notFound("No routes found matching the provided identifiers");
        }

        const routeIds = resolvedRoutes.map(r => r.documentId || r.id);

        // Get all descendant routes (including the provided routes)
        const includedRouteIds = await getAllDescendantRouteIds(routeIds, strapi, locale);

        // Build base filters to include only pages that are children of included routes
        const baseFilters = {
            siteSection: {
                $eq: siteSection
            },
            ...filters,
            parent: {
                documentId: {
                    $in: includedRouteIds
                }
            }
        };

        // Apply status filter
        const pageFilters = applyStatusFilter(baseFilters, status);

        // Count pages
        const pagesCount = await strapi.documents('api::page.page').count({
            filters: pageFilters,
            locale: locale,
        });

        // Get pages
        const pages = await strapi.documents('api::page.page').findMany({
            filters: pageFilters,
            populate: {
                ...populate,
                parent: true
            },
            pagination: pagination,
            sort: sort,
            locale: locale,
        });

        const numberOfPages = Math.ceil(pagesCount / (pagination?.pageSize || 10));

        // Add fullSlug to pages
        const pagesWithSlug = await Promise.all(
            pages.map(async (page) => {
                const siteSection = page.siteSection;
                return {
                    ...page,
                    fullSlug: await buildPageFullSlug(page, siteSection, strapi, locale)
                };
            })
        );

        // Add status to pages
        const pagesWithStatus = await addStatusToPages(pagesWithSlug);

        ctx.status = 200;
        ctx.body = {
            data: pagesWithStatus,
            meta: {
                pagination: {
                    page: (pagination?.page && pagination?.page >= numberOfPages) ? pagination?.page : 1,
                    pageSize: pagination?.pageSize || 10,
                    pageCount: (numberOfPages > 0) ? numberOfPages : 1,
                    total: pagesCount,
                },
                includedRoutes: includedRouteIds.length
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

module.exports = getPagesByRouteInclude;

