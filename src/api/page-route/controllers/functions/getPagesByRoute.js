const { applyStatusFilter, addStatusToPages } = require('./pageStatusHelpers');
const getDrafts = require('./getDrafts');

// Helper function to get documentIds of pages that have only one record
async function getSingleRecordPages({ locale = "en", siteSection = "library"}, strapi) {
    try {
        const knex = strapi.db.connection;

        // Build base query to get documentIds that appear exactly once
        let query = knex('pages')
            .select('document_id')
            .groupBy('document_id')
            .having(knex.raw('COUNT(*) = 1'))
            .where('locale', locale)
            .where('site_section', siteSection);

        // Execute query
        const result = await query;

        // Extract just the documentIds
        const documentIds = result.map(row => row.document_id);

        return documentIds;
    } catch (error) {
        console.error('getSingleRecordPages error:', error);
        throw new Error(error);
    }
}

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

async function getPagesByRoute(ctx, strapi) {
    try {
        const { locale, filters = {}, sort, pagination, populate, route, status } = ctx.request.query;
        const { siteSection } = ctx.params;

        if (!siteSection) {
            return ctx.badRequest("Site section is required as a URL parameter");
        }

        // If route is not specified, return all pages with no parent
        if (!route) {
            let pageFilters = {
                siteSection: {
                    $eq: siteSection
                },
                parent: {
                    $null: true
                },
                ...filters
            };

            if (status === 'draft') {
                const draftPageIds = await getSingleRecordPages({ locale, siteSection }, strapi);
                pageFilters.documentId = {
                    $in: draftPageIds
                };
            }

            let rootPagesQuery = {
                filters: pageFilters,
                populate: {
                    ...populate,
                    parent: true
                },
                pagination: pagination,
                sort: sort,
                locale: locale,
            };

            if (status) {
                rootPagesQuery.status = status;
            }

            // Get all pages with no parent for the site section
            const rootPagesCount = await strapi.documents('api::page.page').count(rootPagesQuery);

            const rootPages = await strapi.documents('api::page.page').findMany(rootPagesQuery);

            const numberOfPages = Math.ceil(rootPagesCount / (pagination?.pageSize || 10));

            // Add fullSlug to pages
            const pagesWithSlug = await Promise.all(
                rootPages.map(async (page) => ({
                    ...page,
                    fullSlug: await buildPageFullSlug(page, siteSection, strapi, locale)
                }))
            );

            // Add status to pages
            const pagesWithStatus = await addStatusToPages(pagesWithSlug);

            ctx.status = 200;
            ctx.body = {
                data: pagesWithStatus,
                parent: null,
                meta: {
                    pagination: {
                        page: (pagination?.page && pagination?.page >= numberOfPages) ? pagination?.page : 1,
                        pageSize: pagination?.pageSize || 10,
                        pageCount: (numberOfPages > 0) ? numberOfPages : 1,
                        total: rootPagesCount,
                    },
                }
            };
            return;
        }

        const pageRoute = await strapi.documents('api::page-route.page-route').findFirst({
            filters: {
                siteSection: {
                    $eq: siteSection
                },
                slug: {
                    $eq: route
                }
            },
            populate: {
                pages: true,
                parent: true,
                localizations: {
                    populate: {
                        pages: true,
                        parent: true,
                    }
                }
            }
        });

        if (!pageRoute || !pageRoute.id) {
            return ctx.notFound("Route not found");
        }

        let routeId
        if (locale === "fr" || locale === "fr-CA") {
            const frenchRoute = pageRoute?.localizations?.find(loc=> loc.locale === "fr-CA")

            if (!frenchRoute) {
                return ctx.notFound("Route not found in French");
            }

            routeId = frenchRoute?.id
        } else {
            routeId = pageRoute.id
        }

        if (!routeId) {
            return ctx.notFound("Route not found");
        }

        // Build filters with status
        // const pageFilters = applyStatusFilter({
        //     parent: {
        //         $eq: routeId
        //     },
        //     ...filters
        // }, status);

        let pageFilters = {
            parent: {
                $eq: routeId
            },
            ...filters
        };

        if (status === 'draft') {
            const draftPageIds = await getSingleRecordPages({ locale, siteSection }, strapi);

            pageFilters.documentId = {
                $in: draftPageIds
            };
        } 

        const pagesQuery = {
            filters: pageFilters,
            populate: {
                ...populate,
                parent: true
            },
            pagination: pagination,
            sort: sort,
            locale: locale,
        };

        if (status) {
            pagesQuery.status = status;
        }

        const pagesCount = await strapi.documents('api::page.page').count(pagesQuery);
 
        const pages = await strapi.documents('api::page.page').findMany(pagesQuery);

        const numberOfPages = Math.ceil(pagesCount / (pagination?.pageSize || 10));

        // Add fullSlug to pages
        const pagesWithSlug = await Promise.all(
            pages.map(async (page) => ({
                ...page,
                fullSlug: await buildPageFullSlug(page, siteSection, strapi, locale)
            }))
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

module.exports = getPagesByRoute;