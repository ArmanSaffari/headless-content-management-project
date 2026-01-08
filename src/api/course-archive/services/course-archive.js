'use strict';

/**
 * course-archive service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::course-archive.course-archive');
