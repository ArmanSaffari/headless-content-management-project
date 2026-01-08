'use strict';

/**
 * donation-campaign controller
 */
const totalDonationsForCampaign = require ('../services/donation-info');

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::donation-campaign.donation-campaign', ({ strapi }) => ({

    async info(ctx) {
        const { docId } = ctx.params;
        const { locale } = ctx.query;

        if (!docId) {
            return ctx.notFound("docId is required");
        }

        const campaign = await strapi
            .documents('api::donation-campaign.donation-campaign')
            .findOne({
                documentId: docId,
                status: "published",
                locale: locale || "en",
        });

        if (!campaign) {
            return ctx.notFound('Campaign Not found');
        }
        
        const totalDonation = await totalDonationsForCampaign(campaign.id);

        return ctx.created({
            id: campaign.id,
            documentId: campaign.documentId,
            total: totalDonation
        });
    }
}));
