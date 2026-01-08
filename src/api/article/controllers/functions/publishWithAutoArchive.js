const generateArticlePopulate = require("../../../../utils/populateArticle");
const filterProperties = require("../../../../utils/filterProperties");

async function publishWithAutoArchive(ctx, strapi) {
  try {
    const { id } = ctx.params;
    const { locale } = ctx.query;

    const populateQuery = {
      populate: await generateArticlePopulate(),
    };

    const draftEntity = await strapi.documents("api::article.article").findOne({
      documentId: id,
      status: "draft",
      ...(locale ? { locale } : {}),
      ...populateQuery,
    });

    if (!draftEntity) {
      ctx.throw(404, "There is not draft version to publish.");
    }

    // Check if there's a previous published version and archive it
    const publishedEntity = await strapi
      .documents("api::article.article")
      .findOne({
        documentId: id,
        status: "published",
        ...(locale && { locale }),
        ...populateQuery,
      });

    let publishedData = {};

    if (!publishedEntity) {
      // (1) it is the first time to publish the article
      publishedData = await strapi.documents("api::article.article").publish({
        documentId: id,
        ...(locale && { locale }),
      });

      return ctx.created({
        data: publishedData.entries[0],
        message: "article published.",
      });
    } else {
      if (draftEntity.updatedAt > publishedEntity.publishedAt) {
        // (2) the draft is newer than the published

        // Archive the previous published version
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
        });

        // Publish the draft
        publishedData = await strapi.documents("api::article.article").publish({
          documentId: id,
          ...(locale && { locale }),
          ...populateQuery,
        });

        return ctx.created({
          data: publishedData.entries[0],
          message: "Article published and the previous revision archived.",
        });
      } else {
        // (2) the draft is already published
        ctx.throw(400, "The draft is already published.");
      }
    }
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

module.exports = publishWithAutoArchive;
