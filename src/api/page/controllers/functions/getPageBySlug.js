const getFullSlugByDocumentId = require('./getFullSlugByDocumentId');

async function getPageBySlug(ctx, strapi) {
  try {
    const { slug } = ctx.params;
    const { locale, populate } = ctx.query;
    const requestedLocale = locale || 'en';

    if (!slug) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'Slug parameter is required',
          details: {},
        },
      };
    }

    const separatedSlug = slug.split('/');

    const pageSlug = separatedSlug.pop();

    let siteSection = "library";
    if (separatedSlug.length > 0) {
        siteSection = separatedSlug.shift();
    }

    const populateBlocks = [
        "blocks",
        "blocks.file",
        "blocks.files",
        "blocks.previewFiles",
        "blocks.items",
        "blocks.items.file",
        "blocks.items.files",
        "blocks.items.previewFiles",
        "blocks.form",
        "blocks.from.items",
        "parent",
        "parent.parent",
        "localizations",
        "localizations.parent",
        "localizations.parent.parent"
    ]

    if (populate && populate.length > 0) {
        populateBlocks.push(...populate);
    }

    let filters = {
        slug: { $eq: pageSlug },
        siteSection: { $eq: siteSection },
        locale: { $eq: requestedLocale  },
    }

    if (separatedSlug.length > 0) {
        filters.parent = { $not: null }
    } else {
        filters.parent = { $eq: null }
    }
    
    // Find published pages with the slug
    const publishedPages = await strapi.documents('api::page.page').findMany({
        filters: filters,
        populate: populateBlocks,
    });

    if (!publishedPages || publishedPages.length === 0) {
      ctx.status = 404;
      return {
        data: null,
        error: {
          status: 404,
          name: 'NotFound',
          message: 'Page not found',
          details: {},
        },
      };
    }

    let filteredPages = publishedPages.map(page => {
        return {
            ...page,
            parents: [ page.parent ]
        }
    });

    let parentSlug = "";
    let comparingParent = null;
    // if there are at least one parent, we need to find the parent route
    while (separatedSlug.length > 0) {
        parentSlug = separatedSlug.pop();

        filteredPages = filteredPages.filter(page => page?.parents[page?.parents.length - 1]?.slug === parentSlug);

        //if nothing found, return 404
        if (filteredPages.length === 0) {
            ctx.status = 404;
            return {
                data: null,
                error: {
                    status: 404,
                    name: 'NotFound',
                    message: 'Page not found',
                },
            };
        }
        
        //if there are still routes to deep into, we need to find the parent route
        if (separatedSlug.length > 0) {
            filteredPages = await Promise.all(filteredPages.map(async (page) => {
                comparingParent = page?.parents[page?.parents.length - 1];
                let foundParent = comparingParent ? await strapi.documents('api::page-route.page-route').findFirst({
                    filters: {
                        documentId: { $eq: comparingParent?.parent?.documentId },
                        siteSection: { $eq: siteSection },
                        locale: { $eq: requestedLocale },
                    },
                    populate: ["parent"]
                }) : null;
                return {
                    ...page,
                    parents: [ ...page.parents, foundParent ]
                }
            }));
        } else {
            filteredPages = filteredPages.filter(page => !page?.parents[page?.parents.length - 1]?.parent);
        }
    }
    
    if (filteredPages.length === 0) {
        ctx.status = 404;
        return {
            data: null,
            error: {
                status: 404,
                name: 'NotFound',
                message: 'Page not found',
                details: {},
            },
        };
    }

    // Build localizations with full slugs using the helper function
    const selectedPage = filteredPages[0];
    const localizations = {};

    if (selectedPage.localizations && selectedPage.localizations.length > 0) {
        for (const localization of selectedPage.localizations) {
            const locLocale = localization.locale;
            // Pass the depth based on parents.length (up to 10)
            const depth = Math.min(selectedPage.parents ? selectedPage.parents.length + 1 : 1, 10);
            const fullSlug = await getFullSlugByDocumentId(strapi, selectedPage.documentId, locLocale, siteSection, depth);
            
            if (fullSlug) {
                localizations[locLocale] = {
                    slug: fullSlug,
                    siteSection: localization.siteSection
                };
            }
        }
    }

    ctx.status = 200;
    return {
      data: {
        ...selectedPage,
        localizations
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
        message: error.message || 'An unexpected error occurred',
        details: error.details || {},
      },
    };
  }
}

module.exports = getPageBySlug;
