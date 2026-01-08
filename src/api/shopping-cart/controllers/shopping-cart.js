'use strict';

/**
 * shopping-cart controller
 */

const addItemToCart = require('./functions/addItemToCart');
const removeItemFromCart = require('./functions/removeItemFromCart');
const clearCart = require('./functions/clearCart');
const getCart = require('./functions/getCart');
const getCartWithDiscounts = require('./functions/getCartWithDiscounts');

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::shopping-cart.shopping-cart', ({ strapi }) => ({
  async getCartHandler(ctx) {
    return await getCart(ctx, strapi);
  },
  async getCartWithDiscountsHandler(ctx) {
    return await getCartWithDiscounts(ctx, strapi);
  },
  async addItemHandler(ctx) {
    return await addItemToCart(ctx, strapi);
  },
  async removeItemHandler(ctx) {
    return await removeItemFromCart(ctx, strapi);
  },
  async clearCartHandler(ctx) {
    return await clearCart(ctx, strapi);
  }
}));
