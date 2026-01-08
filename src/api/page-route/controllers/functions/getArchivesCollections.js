

async function getArchivesCollections(ctx, strapi) {
    try {
        const { data } = ctx.request.body;


        ctx.status = 200;
        ctx.body = {
            data: {
                title: "Archives Collections",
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

module.exports = getArchivesCollections;