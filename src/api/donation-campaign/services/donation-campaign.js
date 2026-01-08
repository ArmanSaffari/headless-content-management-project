'use strict';

/**
 * donation-campaign service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::donation-campaign.donation-campaign');
