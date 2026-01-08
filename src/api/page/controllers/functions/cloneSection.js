async function cloneSection(ctx, strapi) {
  try {
    const { id: documentId } = ctx.params;
    const { locale, status } = ctx.query;
    const { blocks } = ctx.request.body;
    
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

    // Validate blocks array
    if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'blocks array is required and must contain at least one block with id',
          details: {},
        },
      };
    }

    // Validate that each block has an id
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (!block || !block.id) {
        ctx.status = 400;
        return {
          data: null,
          error: {
            status: 400,
            name: 'BadRequest',
            message: `Block at index ${i} is missing id property`,
            details: {},
          },
        };
      }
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

    // Get current blocks
    const currentBlocks = page.blocks || [];
    
    // Extract block IDs to clone
    const blockIdsToClone = blocks.map(block => block.id);
    
    // Find blocks to clone
    const blocksToClone = currentBlocks.filter(block => blockIdsToClone.includes(block.id));
    
    if (blocksToClone.length === 0) {
      ctx.status = 404;
      return {
        data: null,
        error: {
          status: 404,
          name: 'NotFound',
          message: 'No blocks found with the provided IDs',
          details: {
            requestedIds: blockIdsToClone,
            availableIds: currentBlocks.map(block => block.id)
          },
        },
      };
    }

    // Validate that each cloned block has __component and is of allowed type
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

    for (let i = 0; i < blocksToClone.length; i++) {
      const block = blocksToClone[i];
      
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

        // Helper function to prepare a block for cloning
    const prepareBlockForClone = (block) => {
      // Create a new object with just the __component
      const prepared = {
        __component: block.__component
      };

      // Copy all properties except 'id' and handle files specially
      Object.entries(block).forEach(([key, value]) => {
        if (key === 'id') {
          return; // Skip the ID
        }
        if (key === 'file' && value && value.id) {
          prepared.file = { id: value.id };
        } else if (key === 'files' && Array.isArray(value)) {
          prepared.files = value.map(file => file && file.id ? { id: file.id } : null).filter(Boolean);
        } else if (key === 'items' && Array.isArray(value)) {
          prepared.items = value.map(item => {
            if (!item) return null;
            const preparedItem = {};
            if (item.file && item.file.id) {
              preparedItem.file = { id: item.file.id };
            }
            if (item.files && Array.isArray(item.files)) {
              preparedItem.files = item.files.map(file => file && file.id ? { id: file.id } : null).filter(Boolean);
            }
            return Object.keys(preparedItem).length > 0 ? preparedItem : null;
          }).filter(Boolean);
        } else if (key !== '__component') {
          prepared[key] = value;
        }
      });

      return prepared;
    };

    // Clone blocks with proper ID handling
    const clonedBlocks = blocksToClone.map(block => {
      const prepared = prepareBlockForClone(block);
      return prepared;
    });

    // Always add cloned blocks to the end
    const updatedBlocks = [...currentBlocks, ...clonedBlocks];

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
        blocksAdded: clonedBlocks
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
        message: error.message || 'An unexpected error occurred while cloning sections',
        details: error.details || {},
      },
    };
  }
}

module.exports = cloneSection;
