const knex = require('../../../utils/knex');

async function totalDonationsForCampaign(campaignId, status = "confirmed") {
  let query = knex('orders')
    .join('orders_donation_campaign_lnk', 'orders.id', 'orders_donation_campaign_lnk.order_id')
    .where('orders_donation_campaign_lnk.donation_campaign_id', campaignId);

  if (status) {
    query = query.where('orders.order_status', status);
  }

  const [{ total }] = await query.sum({ total: 'orders.donation_amount' });

  return Number(total) || 0;
}

module.exports = totalDonationsForCampaign;
