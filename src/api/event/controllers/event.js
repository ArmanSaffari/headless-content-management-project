'use strict';

/**
 * event controller
 */

const getSessions = require('./functions/getSessions');
const getEventData = require('./functions/getEventData');
const addJLiveEvent = require('./functions/addJLiveEvent');
const syncJLiveEvent = require('./functions/syncJLiveEvent');
const getJLiveEventById = require('./functions/getJLiveEventById');
const getEventByExternalId = require('./functions/getEventByExternalId');
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::event.event', ({ strapi }) => ({
  async getSessionsHandler(ctx) {
    return await getSessions(ctx, strapi);
  },
  async getDataHandler(ctx) {
    return await getEventData(ctx, strapi);
  },
  async addJLiveEventHandler(ctx) {
    return await addJLiveEvent(ctx, strapi);
  },
  async syncJLiveEventHandler(ctx) {
    return await syncJLiveEvent(ctx, strapi);
  },
  async getJLiveEventByIdHandler(ctx) {
    return await getJLiveEventById(ctx, strapi);
  },
  async getEventByExternalIdHandler(ctx) {
    return await getEventByExternalId(ctx, strapi);
  }
}));

