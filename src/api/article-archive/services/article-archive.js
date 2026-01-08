'use strict';

/**
 * article-archive service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::article-archive.article-archive');
