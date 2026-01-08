'use strict';

/**
 * media-asset controller
 */

const { createCoreController } = require('@strapi/strapi').factories;
const handleUpload = require('./functions/handleUpload');
const getFoldersTree = require('./functions/getFoldersTree');
const getRootFoldersTree = require('./functions/getRootFoldersTree');
const getAssetsByFolder = require('./functions/getAssetsByFolder');
const getAssetsByFolderInclude = require('./functions/getAssetsByFolderInclude');
const getAssetsByFolderExclude = require('./functions/getAssetsByFolderExclude');
const moveAsset = require('./functions/moveAsset');

module.exports = createCoreController('api::media-asset.media-asset',
    ({ strapi }) => ({
        async uploadAndAttachPath(ctx) {
            return await handleUpload(ctx, strapi);
        },
        async getFoldersTreeHandler(ctx) {
            return await getFoldersTree(ctx, strapi);
        },
        async getRootFoldersTreeHandler(ctx) {
            return await getRootFoldersTree(ctx, strapi);
        },
        async getAssetsByFolderHandler(ctx) {
            return await getAssetsByFolder(ctx, strapi);
        },
        async getAssetsByFolderIncludeHandler(ctx) {
            return await getAssetsByFolderInclude(ctx, strapi);
        },
        async getAssetsByFolderExcludeHandler(ctx) {
            return await getAssetsByFolderExclude(ctx, strapi);
        },
        async moveAssetHandler(ctx) {
            return await moveAsset(ctx, strapi);
        }
    }));
