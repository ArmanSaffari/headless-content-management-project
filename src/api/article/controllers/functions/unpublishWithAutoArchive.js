const generateArticlePopulate = require("../../../../utils/populateArticle");
const filterProperties = require("../../../../utils/filterProperties");

async function unpublishWithAutoArchive(ctx, strapi) {
  try {
    const { id } = ctx.params;
    const { locale } = ctx.query;

    const populateQuery = {
      populate: await generateArticlePopulate(),
    };

    const publishedEntity = await strapi
      .documents("api::article.article")
      .findOne({
        documentId: id,
        status: "published",
        ...(locale && { locale }),
        ...populateQuery,
      });

    if (!publishedEntity) {
      ctx.throw(404, "There is not published version to unpublish.");
    }

    const archivedData = await filterProperties(publishedEntity, [
      "id",
      "documentId",
      "createdBy",
      "updatedBy",
      "createdAt",
      "updatedAt",
      "publishedAt",
      "localizations",
    ]);

    // Archive the previous published version
    await strapi.documents("api::article-archive.article-archive").create({
      data: {
        ...archivedData,
        parentDocumentId: id,
      },
      ...(locale && { locale }),
    });

    // Unpublish the article
    const unpublishedData = await strapi
      .documents("api::article.article")
      .unpublish({
        documentId: id,
        ...(locale && { locale }),
        ...populateQuery,
      });

    return ctx.created({
      data: unpublishedData.entries[0],
      message: "article unpublished and archived.",
    });
  } catch (error) {
    strapi.log.error(error);

    return (ctx.body = {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
      },
    });
  }
}

module.exports = unpublishWithAutoArchive;
