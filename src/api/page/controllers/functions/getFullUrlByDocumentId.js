async function getFullUrlByDocumentId(ctx, strapi) {
  try {
    const { documentId, locale } = ctx.query;
    const requestedLocale = locale || 'en';

    // Validate required parameters
    if (!documentId) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'DocumentId parameter is required',
          details: {},
        },
      };
    }

    // Build populate array for parent hierarchy (up to 10 levels)
    const populateArray = [];
    for (let i = 0; i < 10; i++) {
      let parentPath = "parent";
      for (let j = 0; j < i; j++) {
        parentPath += ".parent";
      }
      populateArray.push(parentPath);
    }

    // Fetch the page with the specified parent depth
    const page = await strapi.documents('api::page.page').findFirst({
      filters: {
        documentId: { $eq: documentId },
        locale: { $eq: requestedLocale }
      },
      populate: populateArray
    });

    if (!page) {
      ctx.status = 404;
      return {
        data: null,
        error: {
          status: 404,
          name: 'NotFound',
          message: `Page not found with documentId: ${documentId} and locale: ${requestedLocale}`,
          details: {},
        },
      };
    }

    // Build the full slug (without site section)
    let fullSlug = page.slug;
    
    // Add parent slugs if they exist
    if (page.parent) {
      let currentParent = page.parent;
      const parentSlugs = [];
      
      while (currentParent && parentSlugs.length < 10) {
        parentSlugs.unshift(currentParent.slug);
        currentParent = currentParent.parent;
      }
      
      if (parentSlugs.length > 0) {
        fullSlug = parentSlugs.join('/') + '/' + fullSlug;
      }
    }

    ctx.status = 200;
    return {
      data: {
        fullSlug: fullSlug,
        siteSection: page.siteSection,
        documentId: page.documentId,
        locale: page.locale,
        title: page.title
      },
      meta: {
        documentId: documentId,
        locale: requestedLocale
      },
      error: null,
    };

  } catch (error) {
    strapi.log.error(`Error getting full URL for documentId ${ctx.query.documentId} and locale ${ctx.query.locale || 'en'}:`, error);

    ctx.status = error.status || 500;
    return {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || 'InternalServerError',
        message: error.message || 'An unexpected error occurred',
        details: error.details || {},
      },
    };
  }
}

module.exports = getFullUrlByDocumentId;