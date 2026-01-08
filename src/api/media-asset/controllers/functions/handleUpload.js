async function handleUpload(ctx, strapi) {
    try {
        
    
        const { files } = ctx.request.files;
        const { folderId } = ctx.request.body;

        if (!files) {
            return ctx.badRequest('No file provided');
        }

        let folder;
        if (folderId) {
            folder = await strapi.documents('api::media-folder.media-folder').findFirst({
                filters: {
                    id: {
                        $eq: folderId
                    }
                }
            });
        } else {
            folder = await strapi.documents('api::media-folder.media-folder').findFirst({
                filters: {
                    path: {
                        $eq: '/'
                    }
                }
            });
        }

        if (!folder) {
            return ctx.badRequest('Folder not found');
        }

        // Upload files
        const uploadService = strapi.plugin('upload').service('upload');

        const uploadedFiles = await uploadService.upload({ data: {}, files });

        const createdAssets = [];

        for (const file of uploadedFiles) {

        const created = await strapi.documents('api::media-asset.media-asset').create({
            data: {
                name: file.name,
                file: file.id,
                folder: folder.id,
                url: file.url,
                mime: file.mime,
                path: `${folder.path}${folder.path === '/' ? '' : '/'}${file.name}`
            }
        });

        createdAssets.push(created);
        }

        ctx.status = 200;
        ctx.body = {
            message: 'File uploaded successfully',
            files: uploadedFiles,
            assets: createdAssets
        }
    } catch (error) {
        strapi.log.error(error);

        ctx.status = error.status || 500;
        ctx.body = {
            message: 'Error uploading file',
            error: error.message
        }
    }
}


module.exports = handleUpload;