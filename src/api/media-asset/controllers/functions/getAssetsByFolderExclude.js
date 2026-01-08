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

// Recursive function to get all descendant folder IDs
async function getAllDescendantFolderIds(folderIds, strapi) {
    const allDescendants = new Set(folderIds);
    let currentLevel = [...folderIds];

    while (currentLevel.length > 0) {
        const children = await strapi.documents('api::media-folder.media-folder').findMany({
            filters: {
                parent: {
                    documentId: {
                        $in: currentLevel
                    }
                }
            }
        });

        if (children.length === 0) break;

        const childIds = children.map(child => child.documentId || child.id);
        childIds.forEach(id => allDescendants.add(id));
        currentLevel = childIds;
    }

    return Array.from(allDescendants);
}

async function getAssetsByFolderExclude(ctx, strapi) {
    try {
        const { filters = {}, sort, pagination, populate, folders = [] } = ctx.request.query;
        const { folderDocumentId } = ctx.params;

        if (!folderDocumentId) {
            return ctx.badRequest("Folder documentId is required as a URL parameter");
        }

        // Parse folders if it's a string (in case it comes as a single value)
        const folderIdentifiers = Array.isArray(folders) ? folders : (folders ? [folders] : []);

        // If no folders specified in query, use the folderDocumentId from params
        if (folderIdentifiers.length === 0) {
            folderIdentifiers.push(folderDocumentId);
        }

        let excludedFolderIds = [];

        // Get all descendant folders to exclude
        if (folderIdentifiers.length > 0) {
            // First, resolve folder identifiers (could be documentIds) to document IDs
            const resolvedFolders = await strapi.documents('api::media-folder.media-folder').findMany({
                filters: {
                    documentId: {
                        $in: folderIdentifiers
                    }
                }
            });

            if (resolvedFolders.length === 0) {
                // No folders found, return all assets
                excludedFolderIds = [];
            } else {
                const folderIds = resolvedFolders.map(f => f.documentId || f.id);
                excludedFolderIds = await getAllDescendantFolderIds(folderIds, strapi);
            }
        }

        // Build base filters
        let baseFilters = {
            ...filters
        };

        if (excludedFolderIds.length > 0) {
            baseFilters.folder = {
                documentId: {
                    $notIn: excludedFolderIds
                }
            };
        }

        // Count assets
        const assetsCount = await strapi.documents('api::media-asset.media-asset').count({
            filters: baseFilters
        });

        // Get assets
        const assets = await strapi.documents('api::media-asset.media-asset').findMany({
            filters: baseFilters,
            populate: {
                ...populate,
                folder: true
            },
            pagination: pagination,
            sort: sort,
        });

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
            meta: {
                pagination: {
                    page: (pagination?.page && pagination?.page >= numberOfPages) ? pagination?.page : 1,
                    pageSize: pagination?.pageSize || 10,
                    pageCount: (numberOfPages > 0) ? numberOfPages : 1,
                    total: assetsCount,
                },
                excludedFolders: excludedFolderIds.length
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

module.exports = getAssetsByFolderExclude;

