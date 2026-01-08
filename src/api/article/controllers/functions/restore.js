const generateArticlePopulate = require("../../../../utils/populateArticle");
const filterProperties = require("../../../../utils/filterProperties");

async function restore(ctx, strapi) {
  try {
    const { id } = ctx.params;
    const { locale } = ctx.query;
    const { documentIdToRestore } = ctx.request.body;

    if (!documentIdToRestore) {
      ctx.throw(400, "documentIdToRestore is required.");
    }

    const populateQuery = {
      populate: await generateArticlePopulate(),
    };

    // Call findOne
    const archivedEntity = await strapi
      .documents("api::article-archive.article-archive")
      .findOne({
        documentId: documentIdToRestore,
        ...(locale && { locale }),
        ...populateQuery,
      });

    if (!archivedEntity) {
      ctx.throw(404, "The archived entity does not exist.");
    }

    // find the published entity
    const publishedEntity = await strapi
      .documents("api::article.article")
      .findOne({
        documentId: id,
        status: "published",
        ...(locale && { locale }),
        ...populateQuery,
      });

    if (publishedEntity) {
      // Archive the current published version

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

      await strapi.documents("api::article-archive.article-archive").create({
        data: {
          ...archivedData,
          parentDocumentId: id,
        },
        ...(locale && { locale }),
        ...populateQuery,
      });
    }

    // Restore the archived entity

    const restoredData = filterProperties(archivedEntity, [
      "id",
      "documentId",
      "createdBy",
      "updatedBy",
      "createdAt",
      "updatedAt",
      "publishedAt",
      "localizations",
    ]);

    const restoredEntity = await strapi
      .documents("api::article.article")
      .update({
        documentId: id,
        ...(locale && { locale }),
        status: "published",
        data: restoredData,
      });

    ctx.created({
      data: restoredEntity,
      message: "Archived entity restored.",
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

module.exports = restore;
