'use strict';

/**
 * page-route controller
 */
const getArchivesWorkshops = require('./functions/getArchivesWorkshops');
const getArchivesExhibitions = require('./functions/getArchivesExhibitions');
const getArchivesCollections = require('./functions/getArchivesCollections');
const getPagesByRoute = require('./functions/getPagesByRoute');
const getRoutesTree = require('./functions/getRoutesTree');
const getPagesByRouteExclude = require('./functions/getPagesByRouteExclude');
const getPagesByRouteInclude = require('./functions/getPagesByRouteInclude');

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::page-route.page-route',
    ({ strapi }) => ({
        async getPagesByRouteHandler(ctx) {
            return await getPagesByRoute(ctx, strapi);
        },
        async getRoutesTreeHandler(ctx) {
            return await getRoutesTree(ctx, strapi);
        },
        async getPagesByRouteExcludeHandler(ctx) {
            return await getPagesByRouteExclude(ctx, strapi);
        },
        async getPagesByRouteIncludeHandler(ctx) {
            return await getPagesByRouteInclude(ctx, strapi);
        },
        async getArchivesWorkshopsHandler(ctx) {
            return await getArchivesWorkshops(ctx, strapi);
        },
        async getArchivesExhibitionsHandler(ctx) {
            return await getArchivesExhibitions(ctx, strapi);
        },
        async getArchivesCollectionsHandler(ctx) {
            return await getArchivesCollections(ctx, strapi);
        }
    })  
);
