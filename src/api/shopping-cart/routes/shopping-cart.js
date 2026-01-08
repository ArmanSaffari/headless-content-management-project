'use strict';

/**
 * shopping-cart router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/shopping-cart',
      handler: 'shopping-cart.getCartHandler',
      config: {
        auth: {},
        middlewares: ['api::shopping-cart.load-cart'],
        policies: [
          // 'global::auth-access-control'
        ]
      }
    },
    {
      method: 'GET',
      path: '/shopping-cart/with-discounts',
      handler: 'shopping-cart.getCartWithDiscountsHandler',
      config: {
        auth: {},
        middlewares: ['api::shopping-cart.load-cart'],
        policies: [
          // 'global::auth-access-control'
        ]
      }
    },
    {
      method: 'POST',
      path: '/shopping-cart/add-item',
      handler: 'shopping-cart.addItemHandler',
      config: {
        auth: {},
        middlewares: ['api::shopping-cart.load-cart'],
        policies: [
          // 'global::auth-access-control'
        ]
      }
    },
    {
      method: 'DELETE',
      path: '/shopping-cart/remove-item/:itemId',
      handler: 'shopping-cart.removeItemHandler',
      config: {
        auth: {},
        middlewares: ['api::shopping-cart.load-cart'],
        policies: [
          // 'global::auth-access-control'
        ]
      }
    },
    {
      method: 'DELETE',
      path: '/shopping-cart/clear',
      handler: 'shopping-cart.clearCartHandler',
      config: {
        auth: {},
        middlewares: ['api::shopping-cart.load-cart'],
        policies: [
          // 'global::auth-access-control'
        ]
      }
    }
  ]
};
