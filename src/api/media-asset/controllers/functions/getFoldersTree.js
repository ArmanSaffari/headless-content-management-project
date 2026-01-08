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

// Helper function to recursively build populate object for nested children
function buildNestedPopulate(maxDepth, currentDepth = 0) {
    if (currentDepth >= maxDepth) {
        return {};
    }

    return {
        children: {
            populate: buildNestedPopulate(maxDepth, currentDepth + 1)
        }
    };
}

// Recursive function to add fullPath to folder and all its children
async function addFullPathToFolders(folders, strapi) {
    const foldersWithPath = [];

    for (const folder of folders) {
        const folderWithPath = {
            ...folder,
            fullPath: await buildFullPath(folder.documentId || folder.id, strapi)
        };

        // Recursively process children if they exist
        if (folder.children && folder.children.length > 0) {
            folderWithPath.children = await addFullPathToFolders(folder.children, strapi);
        }

        foldersWithPath.push(folderWithPath);
    }

    return foldersWithPath;
}

async function getFoldersTree(ctx, strapi) {
    try {
        const { folderDocumentId } = ctx.params;

        if (!folderDocumentId) {
            return ctx.badRequest("Folder documentId is required");
        }

        const maxDepth = 10;

        // Find folder by documentId
        const folder = await strapi.documents('api::media-folder.media-folder').findOne({
            documentId: folderDocumentId,
            populate: buildNestedPopulate(maxDepth)
        });

        if (!folder) {
            return ctx.notFound("Folder not found");
        }

        // Return folder as a tree (single folder with its children)
        const folderTree = [folder];

        // Add fullPath to all folders in the tree
        const foldersWithPath = await addFullPathToFolders(folderTree, strapi);

        ctx.status = 200;
        ctx.body = {
            data: foldersWithPath,
            meta: {
                folderDocumentId: folderDocumentId,
                maxDepth: maxDepth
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

module.exports = getFoldersTree;

