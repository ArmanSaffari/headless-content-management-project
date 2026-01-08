'use strict';

/**
 * order controller
 */

const createOrderFromSubscription = require('./functions/createOrderFromSubscription');
const createOrderWithoutSubscription = require('./functions/createOrderWithoutSubscription');
const createSubscriptionOrder = require('./functions/createSubscriptionOrder');
const placeOrderFromShoppingCart = require('./functions/placeOrderFromShoppingCart');

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::order.order', ({ strapi }) => ({
  async createOrderFromSubscriptionHandler(ctx) {
    const { subscriptionId, eventId } = ctx.params;
    return await createOrderFromSubscription(ctx, subscriptionId, eventId, strapi);
  },
  async createOrderWithoutSubscriptionHandler(ctx) {
    const { eventId } = ctx.params;
    return await createOrderWithoutSubscription(ctx, eventId, strapi);
  },
  async createSubscriptionOrderHandler(ctx) {
    return await createSubscriptionOrder(ctx, strapi);
  },
  async placeOrderFromShoppingCartHandler(ctx) {
    return await placeOrderFromShoppingCart(ctx, strapi);
  }
}));
