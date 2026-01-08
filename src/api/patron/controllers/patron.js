'use strict';

/**
 * patron controller
 */

const getMe = require('./functions/getMe');
const getMyOrders = require('./functions/getMyOrders');
const getMyAttendees = require('./functions/getMyattendees');
const easyLogin = require('./functions/easyLogin');
const validateLogin = require('./functions/validateLogin');

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::patron.patron', ({ strapi }) => ({
  async getMeHadler(ctx) {
    return await getMe(ctx, strapi);
  },
  async getMyOrdersHandler(ctx) {
    return await getMyOrders(ctx, strapi);
  },
  async getMyAttendeesHandler(ctx) {
    return await getMyAttendees(ctx, strapi);
  },
  async easyLoginHandler(ctx) {
    return await easyLogin(ctx, strapi);
  },
  async validateLoginHandler(ctx) {
    return await validateLogin(ctx, strapi);
  }
}));
