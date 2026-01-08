"use strict";

async function getSiblings(ctx, strapi) {
  try {
    const { id } = ctx.params;
    const { locale } = ctx.query;
    const requestedLocale = locale || 'en';

    if (!id) {
      ctx.status = 400;
      return {
        data: null,
        error: {
          status: 400,
          name: 'BadRequest',
          message: 'ID parameter is required',
          details: {},
        },
      };
    }

    // 1) Load current page with parent
    const current = await strapi.documents("api::page.page").findOne({
      documentId: id,
      locale: requestedLocale,
      populate: ["parent"],
    });

    if (!current) {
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

    // Build parent filter (siblings)
    const parentFilter = current.parent
      ? { parent: { documentId: current.parent.documentId } }
      : { parent: { $null: true } };

    // 2) Fetch all siblings (including current page for ordering)
    const allSiblings = await strapi.documents("api::page.page").findMany({
      locale: current.locale,
      filters: parentFilter,
      populate: ["parent"],
      sort: { id: 'asc' },
      limit: 1000,
    });

    // 3) Find current page index and determine next sibling
    const currentIndex = allSiblings.findIndex(sibling => sibling.documentId === current.documentId);

    let nextSibling = null;
    let previousSibling = null;
    if (currentIndex !== -1 && currentIndex > 0 && currentIndex < allSiblings.length - 1) {
      nextSibling = allSiblings[currentIndex + 1];
      previousSibling = allSiblings[currentIndex - 1];
    } else if ( currentIndex === 0) {
      nextSibling = allSiblings[currentIndex + 1];
      previousSibling = allSiblings[allSiblings.length - 1];
    } else if ( currentIndex === allSiblings.length - 1) {
      previousSibling = allSiblings[currentIndex - 1];
      nextSibling = allSiblings[0];
    }

    // 4) Prepare response data
    const siblings = allSiblings.map(sibling => ({
      documentId: sibling.documentId,
      title: sibling.title,
      slug: sibling.slug,
      publishedAt: sibling.publishedAt,
      isCurrent: sibling.documentId === current.documentId
    }));

    const response = {
      data: siblings,
      next: nextSibling ? nextSibling.slug : null,
      previous: previousSibling ? previousSibling.slug : null,
      meta: {
        total: siblings.length,
        currentIndex: currentIndex,
        hasNext: !!nextSibling,
        hasPrevious: !!previousSibling
      }
    };
    //   hasNext: response.meta.hasNext

    ctx.status = 200;
    return response;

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

module.exports = getSiblings;
