"use strict";

/**
 *  article controller
 */

const publishWithAutoArchive = require("./functions/publishWithAutoArchive");
const unpublishWithAutoArchive = require("./functions/unpublishWithAutoArchive");
const restore = require("./functions/restore");

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController("api::article.article", ({ strapi }) => {
  return {
    async publishWithAutoArchiveHandler(ctx) {
      return publishWithAutoArchive(ctx);
    },

    async unpublishWithAutoArchiveHandler(ctx) {
      return unpublishWithAutoArchive(ctx);
    },

    async restoreHandler(ctx) {
      return restore(ctx);
    },
  };
});
