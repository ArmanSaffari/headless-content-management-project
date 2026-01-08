"use strict";

/**
 * course controller
 */

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController("api::course.course", ({ strapi }) => ({
  async publishWithAutoArchiveHandler(ctx) {
    return await publishWithAutoArchive(ctx, strapi);
  },

  async unpublishWithAutoArchiveHandler(ctx) {
    return await unpublishWithAutoArchive(ctx, strapi);
  },

  async restoreHandler(ctx) {
    return await restore(ctx, strapi);
  },
}));
