module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/upload/v2',
      handler: 'media-asset.uploadAndAttachPath',
      config: {
        policies: [],
        middlewares: []
      }
    },
    {
      method: "GET",
      path: "/folders/tree",
      handler: "media-asset.getRootFoldersTreeHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Root folders tree',
          description: 'Get nested tree structure of all root folders (up to 50 levels deep)'
        }
      },
    },
    {
      method: "GET",
      path: "/folders/:folderDocumentId/tree",
      handler: "media-asset.getFoldersTreeHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Folders tree',
          description: 'Get nested tree structure of folder by documentId (up to 10 levels deep)'
        }
      },
    },
    {
      method: "GET",
      path: "/folders/:folderDocumentId/exclude",
      handler: "media-asset.getAssetsByFolderExcludeHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Assets excluding folders',
          description: 'Get all media assets excluding children/descendants of specified folders'
        }
      },
    },
    {
      method: "GET",
      path: "/folders/:folderDocumentId/include",
      handler: "media-asset.getAssetsByFolderIncludeHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Assets including folders',
          description: 'Get only media assets that are children/descendants of specified folders'
        }
      },
    },
    {
      method: "GET",
      path: "/folders/:folderDocumentId/files",
      handler: "media-asset.getAssetsByFolderHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Assets by folder',
          description: 'Get media assets by folder documentId with standard Strapi query params'
        }
      },
    },
    {
      method: "PUT",
      path: "/move/:assetId",
      handler: "media-asset.moveAssetHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Move asset',
          description: 'Move a media asset from one folder to another'
        }
      },
    }
  ],
};
