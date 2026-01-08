'use strict';

/**
 * order router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/orders',
      handler: 'order.find',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'GET',
      path: '/orders/:id',
      handler: 'order.findOne',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'POST',
      path: '/orders',
      handler: 'order.create',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'PUT',
      path: '/orders/:id',
      handler: 'order.update',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'DELETE',
      path: '/orders/:id',
      handler: 'order.delete',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'POST',
      path: '/orders/from-subscription/:subscriptionId/event/:eventId',
      handler: 'order.createOrderFromSubscriptionHandler',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'POST',
      path: '/orders/for-event/:eventId',
      handler: 'order.createOrderWithoutSubscriptionHandler',
      config: {
        auth: {}
      }
    },
    {
      method: 'POST',
      path: '/orders/subscription',
      handler: 'order.createSubscriptionOrderHandler',
      config: {
        auth: {
          strategies: ['users-permissions', 'api-token']
        },
        policies: [
          // 'global::auth-access-control'
        ],
        tag: {
          name: 'SubscriptionOrder',
          description: 'Create order from subscription-type and user'
        }
      }
    },
    {
      method: 'POST',
      path: '/orders/from-shopping-cart',
      handler: 'order.placeOrderFromShoppingCartHandler',
      middleware: ['shopping-cart::load-cart'],
      config: {
        auth: {}
      }
    }
  ]
};
