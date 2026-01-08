// Helper function to build full path for a folder
async function buildFullPath(folderId, strapi) {
    const pathParts = [];
    let currentFolderId = folderId;

    // Traverse up the parent chain to build the path
    while (currentFolderId) {
        const currentFolder = await strapi.documents('api::media-folder.media-folder').findOne({
            documentId: currentFolderId,
            populate: {
                parent: true
            }
        });

        if (!currentFolder) break;

        pathParts.unshift(currentFolder.name);
        currentFolderId = currentFolder.parent?.documentId || currentFolder.parent?.id || null;
    }

    return '/' + pathParts.join('/');
}

// Helper function to build full path for an asset
async function buildAssetFullPath(asset, strapi) {
    if (!asset.folder) {
        // Asset has no parent folder
        return '/' + (asset.name || '');
    }

    // Get the parent folder's full path
    const parentFolderId = asset.folder.documentId || asset.folder.id || asset.folder;
    const parentPath = await buildFullPath(parentFolderId, strapi);
    
    // Append asset name to parent folder path
    return parentPath + '/' + (asset.name || '');
}

async function getAssetsByFolder(ctx, strapi) {
    try {
        // Get all Strapi default query parameters
        const { 
            filters = {}, 
            sort, 
            pagination, 
            populate, 
            fields,
            locale,
            publicationState
        } = ctx.request.query;
        const { folderDocumentId } = ctx.params;

        if (!folderDocumentId) {
            return ctx.badRequest("Folder documentId is required as a URL parameter");
        }

        // Find the folder by documentId
        const mediaFolder = await strapi.documents('api::media-folder.media-folder').findOne({
            documentId: folderDocumentId,
            populate: {
                files: true,
                parent: true
            }
        });

        if (!mediaFolder || !mediaFolder.id) {
            return ctx.notFound("Folder not found");
        }

        const folderId = mediaFolder.id;

        // Build filters
        let assetFilters = {
            folder: {
                $eq: folderId
            },
            ...filters
        };

        // Always include file in populate, merge with user's populate
        const populateWithFile = {
            file: true,
            folder: true,
            ...(populate || {})
        };

        const assetsQuery = {
            filters: assetFilters,
            populate: populateWithFile,
            pagination: pagination,
            sort: sort,
        };

        // Add optional Strapi query params
        if (fields) assetsQuery.fields = fields;
        if (locale) assetsQuery.locale = locale;
        if (publicationState) assetsQuery.publicationState = publicationState;

        const assetsCount = await strapi.documents('api::media-asset.media-asset').count(assetsQuery);
 
        const assets = await strapi.documents('api::media-asset.media-asset').findMany(assetsQuery);

        const numberOfPages = Math.ceil(assetsCount / (pagination?.pageSize || 10));

        // Add fullPath to assets
        const assetsWithPath = await Promise.all(
            assets.map(async (asset) => ({
                ...asset,
                fullPath: await buildAssetFullPath(asset, strapi)
            }))
        );

        ctx.status = 200;
        ctx.body = {
            data: assetsWithPath,
            parent: {
                ...mediaFolder,
                documentId: mediaFolder.documentId || mediaFolder.id,
                parentDocumentId: mediaFolder.parent?.documentId || mediaFolder.parent?.id || null
            },
            meta: {
                pagination: {
                    page: (pagination?.page && pagination?.page >= numberOfPages) ? pagination?.page : 1,
                    pageSize: pagination?.pageSize || 10,
                    pageCount: (numberOfPages > 0) ? numberOfPages : 1,
                    total: assetsCount,
                },
            }
        };
    } catch (error) {
        strapi.log.error(error);

        ctx.status = error.status || 500;
        ctx.body = {
            data: null,
            error: {
                status: error.status || 500,
                name: error.name || "InternalServerError",
                message: error.message || "An unexpected error occurred",
                details: error.details || {},
            },
        };
    }
}

module.exports = getAssetsByFolder;

