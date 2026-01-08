async function moveAsset(ctx, strapi) {
    try {
        const { assetId } = ctx.params;
        const { targetFolderId, targetFolderPath } = ctx.request.body;

        if (!assetId) {
            return ctx.badRequest('Asset ID is required');
        }

        if (!targetFolderId && !targetFolderPath) {
            return ctx.badRequest('Either targetFolderId or targetFolderPath is required');
        }

        // Find the asset
        const asset = await strapi.documents('api::media-asset.media-asset').findOne({
            documentId: assetId,
            populate: {
                folder: true
            }
        });

        if (!asset) {
            return ctx.notFound('Asset not found');
        }

        // Find the target folder
        let targetFolder;
        if (targetFolderId) {
            targetFolder = await strapi.documents('api::media-folder.media-folder').findFirst({
                filters: {
                    id: {
                        $eq: targetFolderId
                    }
                }
            });
        } else {
            // Find by path
            const decodedPath = decodeURIComponent(targetFolderPath);
            targetFolder = await strapi.documents('api::media-folder.media-folder').findFirst({
                filters: {
                    path: {
                        $eq: decodedPath
                    }
                }
            });
        }

        if (!targetFolder) {
            return ctx.notFound('Target folder not found');
        }

        // Check if asset is already in the target folder
        const currentFolderId = asset.folder?.documentId || asset.folder?.id || asset.folder;
        const targetFolderIdValue = targetFolder.documentId || targetFolder.id;

        if (currentFolderId === targetFolderIdValue) {
            return ctx.badRequest('Asset is already in the target folder');
        }

        // Calculate new path
        const newPath = `${targetFolder.path}${targetFolder.path === '/' ? '' : '/'}${asset.name}`;

        // Update the asset
        const updatedAsset = await strapi.documents('api::media-asset.media-asset').update({
            documentId: assetId,
            data: {
                folder: targetFolderIdValue,
                path: newPath
            },
            populate: {
                folder: true
            }
        });

        ctx.status = 200;
        ctx.body = {
            message: 'Asset moved successfully',
            data: updatedAsset
        };
    } catch (error) {
        strapi.log.error(error);

        ctx.status = error.status || 500;
        ctx.body = {
            message: 'Error moving asset',
            error: error.message
        };
    }
}

module.exports = moveAsset;

