async function addSectionToBlocks(ctx, strapi) {
  try {
    const { id: documentId } = ctx.params;
    const { locale, status } = ctx.query;
    
    const requestedLocale = locale || 'en';

    // Validate required parameters
    if (!documentId) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'documentId is required',
          details: {},
        },
      };
    }

    // Validate status if provided
    if (status && !['draft', 'published'].includes(status)) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'Invalid status. Must be either "draft" or "published"',
          details: {},
        },
      };
    }

    // Find the page by documentId and locale
    const pageQuery = {
      documentId: documentId,
      locale: requestedLocale,
      status: status === 'published' ? status : "draft"
    };
    
    const page = await strapi.documents('api::page.page').findOne({
        ...pageQuery,
        populate: ["blocks"]
      }
    );

    if (!page) {
      ctx.status = 404;
      return {
        data: null,
        error: {
          status: 404,
          name: 'NotFound',
          message: `Page not found with documentId: ${documentId}, locale: ${requestedLocale}${status ? `, status: ${status}` : ''}`,
          details: {
            query: pageQuery,
            documentId,
            locale: requestedLocale,
            status: status || 'not specified'
          },
        },
      };
    }
    
    // Get the blocks data from request body
    const blocksData = ctx.request.body.blocks;
    
    if (!blocksData || !Array.isArray(blocksData) || blocksData.length === 0) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'blocks array is required and must contain at least one block',
          details: {},
        },
      };
    }

    // Validate that each block has __component and is of allowed type
    const allowedComponents = [
      'shared.slider',
      'shared.rich-text',
      'shared.quote',
      'shared.media',
      'shared.video',
      'shared.timeline',
      'shared.gallery',
      'shared.cta',
      'shared.accordion',
      'shared.visual-editor',
      'shared.custom-html',
      'shared.donation',
      'shared.carousel',
      'shared.multi-column-rich-text',
      'shared.widget',
      'shared.form'
    ];

    for (let i = 0; i < blocksData.length; i++) {
      const block = blocksData[i];
      
      if (!block || !block.__component) {
        ctx.status = 400;
        return {
          data: null,
          error: {
            status: 400,
            name: 'BadRequest',
            message: `Block at index ${i} is missing __component property`,
            details: {},
          },
        };
      }

      if (!allowedComponents.includes(block.__component)) {
        ctx.status = 400;
        return {
          data: null,
          error: {
            status: 400,
            name: 'BadRequest',
            message: `Invalid component type at index ${i}: ${block.__component}. Allowed types: ${allowedComponents.join(', ')}`,
            details: {},
          },
        };
      }
    }

    // Initialize blocks array if it doesn't exist
    const currentBlocks = page.blocks || [];
    
    // Add the new blocks to the end of blocks array
    const updatedBlocks = [...currentBlocks, ...blocksData];

    // Update the page with new blocks
    const updatedPage = await strapi.documents('api::page.page').update({
      documentId: documentId,
      locale: requestedLocale,
      status: status === 'published' ? status : "draft",
      data: {
        blocks: updatedBlocks
      }
    });

    ctx.status = 200;
    return {
      data: {
        ...updatedPage,
        blocksAdded: blocksData
      },
      error: null,
    };

  } catch (error) {
    strapi.log.error(error);

    ctx.status = error.status || 500;
    return {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || 'InternalServerError',
        message: error.message || 'An unexpected error occurred while adding section to blocks',
        details: error.details || {},
      },
    };
  }
}

module.exports = addSectionToBlocks;
