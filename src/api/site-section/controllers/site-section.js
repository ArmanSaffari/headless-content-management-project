"use strict";

/**
 * site-section controller
 */
const getSectionData = require("./functions/getSectionData");
const getDailyNotification = require("./functions/getDailyNotification");
const addHolidaysFromRegions = require("./functions/addHolidaysFromRegions");
const getMonthlyWorkingHours = require("./functions/getMonthlyWorkingHours");
const { search, getSuggestions, reindex, getIndexStatus, manageContentTypes } = require("./functions/search");
const signup = require("./functions/signup");

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController(
  "api::site-section.site-section",
  ({ strapi }) => ({
    async getSectionDataHandler(ctx) {
      return await getSectionData(ctx, strapi);
    },
    async getDailyNotificationHandler(ctx) {
      return await getDailyNotification(ctx, strapi);
    },
    async addHolidaysFromRegionsHandler(ctx) {
      return await addHolidaysFromRegions(ctx, strapi);
    },
    async getMonthlyWorkingHoursHandler(ctx) {
      return await getMonthlyWorkingHours(ctx, strapi);
    },
    async searchHandler(ctx) {
      return await search(ctx, strapi);
    },
    async getSuggestionsHandler(ctx) {
      return await getSuggestions(ctx, strapi);
    },
    async reindexHandler(ctx) {
      return await reindex(ctx, strapi);
    },
    async getIndexStatusHandler(ctx) {
      return await getIndexStatus(ctx, strapi);
    },
    async manageContentTypesHandler(ctx) {
      return await manageContentTypes(ctx, strapi);
    },
    async signupHandler(ctx) {
      return await signup(ctx, strapi);
    }
  })
);
