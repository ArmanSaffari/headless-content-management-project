"use strict";

/**
 * page controller
 */

const generatePageDynamicZonePopulate = require("../../../utils/populatePage");
const filterProperties = require("../../../utils/filterProperties");
const publishWithAutoArchive = require("./functions/publishWithAutoArchive");
const unpublishWithAutoArchive = require("./functions/unpublishWithAutoArchive");
const restore = require("./functions/restore");
const getAllWithStatus = require("./functions/getAllWithStatus");
const getPageBySlug = require("./functions/getPageBySlug");
const getRelatedPages = require("./functions/getRelatedPages");
const getSiblings = require("./functions/getSiblings");
const getAllChildren = require("./functions/getAllChildren");
const getFullUrlByDocumentId = require("./functions/getFullUrlByDocumentId");
const addSectionToBlocks = require("./functions/addSectionToBlocks");
const cloneSection = require("./functions/cloneSection");
const getWithinSearch = require("./functions/getWithinSearch");

const { createCoreController } = require("@strapi/strapi").factories;

function filterAndCopyProperties(sourceObj, excludedKeys = []) {
  function deepCopyWithoutExcludedKeys(obj) {
    if (Array.isArray(obj)) {
      return obj.map((item) => deepCopyWithoutExcludedKeys(item));
    } else if (obj !== null && typeof obj === "object") {
      return Object.entries(obj).reduce((acc, [key, value]) => {
        if (!excludedKeys.includes(key)) {
          acc[key] = deepCopyWithoutExcludedKeys(value);
        }
        return acc;
      }, {});
    }
    return obj; // Primitive values are returned as-is
  }

  return deepCopyWithoutExcludedKeys(sourceObj);
}

async function getSharedParams(locale) {

  // Compose shared params
  const sharedParams = {
    // populate: populateConfig,
    populate: {
      blocks: {
        populate: "*", // Populates all first-level components within the dynamic zone
      },
    },
    ...(locale && { locale }),
  };
  return sharedParams;
}

module.exports = createCoreController("api::page.page", ({ strapi }) => ({
  async publishWithAutoArchiveHandler(ctx) {
    return await publishWithAutoArchive(ctx, strapi);
  },

  async unpublishWithAutoArchiveHandler(ctx) {
    return await unpublishWithAutoArchive(ctx, strapi);
  },

  async restoreHandler(ctx) {
    return await restore(ctx, strapi);
  },

  async test(ctx) {
    const { id } = ctx.params;

    const populateQuery = {
      populate: await generatePageDynamicZonePopulate(),
    };

    const draftEntity = await strapi.documents("api::page.page").findOne({
      documentId: id,
      status: "draft",
      ...populateQuery,
    });

    const testData = await filterProperties(draftEntity, [
      "id",
      "documentId",
      "createdBy",
      "updatedBy",
      "createdAt",
      "updatedAt",
      "publishedAt",
      "localizations",
    ]);

    ctx.created({
      populateQuery: populateQuery,
      draftEntity: draftEntity,
      testData: testData,
      message: "Done!",
    });
  },

  async getAllWithStatus(ctx) {
    return await getAllWithStatus(ctx, strapi);
  },

  async getPageBySlugHandler(ctx) {
    return await getPageBySlug(ctx, strapi);
  },

  async getRelatedPagesHandler(ctx) {
    return await getRelatedPages(ctx, strapi);
  },

  async getSiblingsHandler(ctx) {
    return await getSiblings(ctx, strapi);
  },

  async getAllChildrenHandler(ctx) {
    return await getAllChildren(ctx, strapi);
  },

  async getFullUrlByDocumentIdHandler(ctx) {
    return await getFullUrlByDocumentId(ctx, strapi);
  },

  async addSectionToBlocksHandler(ctx) {
    return await addSectionToBlocks(ctx, strapi);
  },

  async cloneSectionHandler(ctx) {
    return await cloneSection(ctx, strapi);
  },

  async getWithinSearchHandler(ctx) {
    return await getWithinSearch(ctx, strapi);
  },
}));
