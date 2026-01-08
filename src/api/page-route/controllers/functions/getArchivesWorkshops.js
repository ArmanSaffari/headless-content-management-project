

async function getArchivesWorkshops(ctx, strapi) {
    try {
        const { locale, filters = {}, sort, pagination, populate} = ctx.request.query;

        const pageRoute = await strapi.documents('api::page-route.page-route').findFirst({
            filters: {
                siteSection: {
                    $eq: "archives"
                },
                name: {
                    $eq: "workshops"
                }
            },
            populate: {
                pages: true,
                localizations: {
                    populate: {
                        pages: true,
                    }
                }
            }
        });
        const routeId = (locale === "fr" || locale === "fr-CA") ? pageRoute.localizations.find(loc=> loc.locale === "fr-CA").id : pageRoute.id;

        if (!routeId) {
            return ctx.notFound("No Workshop not found");
        }

        const pages = await strapi.documents('api::page.page').findMany({
            filters: {
                parent: {
                    $eq: routeId
                },
                ...filters
            },
            populate: populate,
            pagination: pagination,
            sort: sort,
            locale: locale,
        });

        ctx.status = 200;
        ctx.body = {
            data: {
                title: "Archives Workshops",
                pageRoute: pageRoute,
                pages: pages,
                locale: locale,
                pagination: pagination,
                populate: populate,
                filters: filters,
                sort: sort,
            },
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

module.exports = getArchivesWorkshops;