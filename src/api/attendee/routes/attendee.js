'use strict';

/**
 * attendee router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/attendees',
      handler: 'attendee.find',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'GET',
      path: '/attendees/:id',
      handler: 'attendee.findOne',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
        ]
      }
    },
    {
      method: 'POST',
      path: '/attendees',
      handler: 'attendee.create',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'PUT',
      path: '/attendees/:id',
      handler: 'attendee.update',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    },
    {
      method: 'DELETE',
      path: '/attendees/:id',
      handler: 'attendee.delete',
      config: {
        auth: {},
        policies: [
          // 'global::auth-access-control'
          ]
      }
    }
  ]
};
