async function getAll(ctx, strapi) {
  try {
    const { locale, pagination, sort, filters, fields, populate } = ctx.query;

    const requestedLocale = locale || 'en';

    const query = {
      where: {
        ...filters,
        locale: requestedLocale,
        publishedAt: { $null: true },
      },
      orderBy: sort,
      select: fields,
      populate: {
        ...populate,
      },
      ...pagination,
    };

    const draftPages = await strapi.db.query('api::page.page').findMany(query);

    if (draftPages.length === 0) {
      return {
        data: [],
        meta: {
          pagination: {
            page,
            pageSize,
            pageCount: 1,
            total: 0,
          },
        },
        error: null,
      }
    } else {

      const documentIds = draftPages.map(p => p.documentId);

      const publishedPages = await strapi.db.query('api::page.page').findMany({
        where: {
          publishedAt: { $notNull: true },
          documentId: { $in: documentIds }
        }
      });

      const publishedByDocId = Object.fromEntries(
        publishedPages.map(p => [p.documentId, p])
      );

      const allPages = draftPages.map(draft => {
        const published = publishedByDocId[draft.documentId];
  
        if (published) {
          const isModified = new Date(draft.updatedAt) > new Date(published.publishedAt);
          return {
            ...published,
            status: isModified ? 'modified' : 'published',
          };
        }
  
        return {
          ...draft,
          status: 'drafted',
        };
      });

      const pageSize = parseInt(pagination?.limit || 25, 10);
      const page = parseInt(pagination?.page || 1, 10);
      const start = (page - 1) * pageSize;
      const paginatedPages = allPages.slice(start, start + pageSize);

      return {
        data: paginatedPages,
        meta: {
          pagination: {
            page,
            pageSize,
            pageCount: Math.ceil(allPages.length / pageSize),
            total: allPages.length,
          },
        },
        error: null,
      };
    }

  } catch (error) {
    strapi.log.error(error);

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

async function getPublishedOrModified(ctx, strapi) {
  try {
    const { locale, pagination, sort, filters, fields, populate } = ctx.query;
    const requestedLocale = locale || 'en';

    // Step 1: Query all published pages
    const publishedPages = await strapi.db.query('api::page.page').findMany({
      where: {
        publishedAt: { $notNull: true },
        locale: requestedLocale,
        ...filters,
      },
      orderBy: sort,
      select: fields,
      populate: {
        ...populate,
      },
    });

    if (publishedPages.length === 0) {
      const pageSize = parseInt(pagination?.limit || 25, 10);
      const page = parseInt(pagination?.page || 1, 10);
      return {
        data: [],
        meta: {
          pagination: {
            page,
            pageSize,
            pageCount: 1,
            total: 0,
          },
        },
        error: null,
      };
    }

    // Step 2: Collect documentIds and check for newer draft versions
    const documentIds = publishedPages.map(p => p.documentId);

    const newerDrafts = await strapi.db.query('api::page.page').findMany({
      where: {
        publishedAt: { $null: true },
        documentId: { $in: documentIds },
        locale: requestedLocale,
      },
    });

    const draftByDocId = Object.fromEntries(
      newerDrafts.map(d => [d.documentId, d])
    );

    const finalList = publishedPages.map(pub => {
      const draft = draftByDocId[pub.documentId];
      const isModified = draft && new Date(draft.updatedAt) > new Date(pub.publishedAt);
      return {
        ...pub,
        status: isModified ? 'modified' : 'published',
      };
    });

    // Step 3: Apply pagination
    const pageSize = parseInt(pagination?.limit || 25, 10);
    const page = parseInt(pagination?.page || 1, 10);
    const start = (page - 1) * pageSize;
    const paginated = finalList.slice(start, start + pageSize);

    return {
      data: paginated,
      meta: {
        pagination: {
          page,
          pageSize,
          pageCount: Math.ceil(finalList.length / pageSize),
          total: finalList.length,
        },
      },
      error: null,
    };

  } catch (error) {
    strapi.log.error(error);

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

async function getAllDrafts(ctx, strapi) {
  try {
    const { locale, pagination, sort, filters, fields, populate } = ctx.query;
    const requestedLocale = locale || 'en';

    // Step 1: Get all drafts (unpublished)
    const draftPages = await strapi.db.query('api::page.page').findMany({
      where: {
        publishedAt: { $null: true },
        locale: requestedLocale,
        ...filters,
      },
      orderBy: sort,
      select: fields,
      populate: {
        ...populate,
      },
    });

    if (draftPages.length === 0) {
      const pageSize = parseInt(pagination?.limit || 25, 10);
      const page = parseInt(pagination?.page || 1, 10);
      return {
        data: [],
        meta: {
          pagination: {
            page,
            pageSize,
            pageCount: 1,
            total: 0,
          },
        },
        error: null,
      };
    }

    // Step 2: Get published counterparts by documentId
    const documentIds = draftPages.map(p => p.documentId);

    const publishedPages = await strapi.db.query('api::page.page').findMany({
      where: {
        publishedAt: { $notNull: true },
        documentId: { $in: documentIds },
        locale: requestedLocale,
      },
    });

    const publishedByDocId = Object.fromEntries(
      publishedPages.map(p => [p.documentId, p])
    );

    // Step 3: Filter for only drafted or modified
    const result = draftPages.map(draft => {
      const published = publishedByDocId[draft.documentId];

      if (published) {
        const isModified = new Date(draft.updatedAt) > new Date(published.publishedAt);
        if (isModified) {
          return {
            ...draft,
            status: 'modified',
          };
        } else {
          return null; // Not modified → exclude
        }
      }

      return {
        ...draft,
        status: 'drafted',
      };
    }).filter(Boolean); // remove nulls

    // Step 4: Pagination
    const pageSize = parseInt(pagination?.limit || 25, 10);
    const page = parseInt(pagination?.page || 1, 10);
    const start = (page - 1) * pageSize;
    const paginated = result.slice(start, start + pageSize);

    return {
      data: paginated,
      meta: {
        pagination: {
          page,
          pageSize,
          pageCount: Math.ceil(result.length / pageSize),
          total: result.length,
        },
      },
      error: null,
    };

  } catch (error) {
    strapi.log.error(error);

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

async function getAllWithStatus(ctx, strapi) {
  if (ctx.query?.status === 'published') {
    return await getPublishedOrModified(ctx, strapi);
  } else if (ctx.query?.status === 'draft') {
    return await getAllDrafts(ctx, strapi);
  } else {
    return await getAll(ctx, strapi);
  }
}

module.exports = getAllWithStatus;
