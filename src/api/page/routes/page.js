"use strict";

/**
 * page router
 */

const { createCoreRouter } = require("@strapi/strapi").factories;
const isNotArchived = require("../middlewares/isNotArchived");

module.exports = createCoreRouter("api::page.page");
