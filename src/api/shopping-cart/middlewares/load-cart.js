/**
 * Load Cart Middleware
 * 
 * This middleware checks for user authentication and loads their shopping cart
 * with all items and relations into ctx.state for use in handlers
 */

module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    try {
      strapi.log.info('[load-cart] Middleware called');
      
      // Check if user exists in ctx
      const user = ctx.state.user;
      strapi.log.info('[load-cart] User from ctx.state:', { userId: user?.id, username: user?.username });
      
      if (!user) {
        strapi.log.warn('[load-cart] No user found in ctx.state - unauthorized');
        return ctx.unauthorized('User authentication required');
      }

      // Get user document to extract documentId
      const userDocument = await strapi.db.query('plugin::users-permissions.user').findOne({
        where: { id: user.id }
      });
      strapi.log.info('[load-cart] User document found:', { 
        id: userDocument?.id, 
        documentId: userDocument?.documentId 
      });

      if (!userDocument || !userDocument.documentId) {
        strapi.log.error('[load-cart] User documentId not found for user:', user.id);
        return ctx.badRequest('User documentId not found');
      }

      // Query shopping cart with all items and their relations
      strapi.log.info('[load-cart] Querying shopping cart for user documentId:', userDocument.documentId);
      const shoppingCarts = await strapi.documents('api::shopping-cart.shopping-cart').findMany({
        filters: {
          user: {
            documentId: userDocument.documentId
          }
        },
        populate: {
          items: {
            populate: ["event", "subscription-type", "donation-campaign"]
          },
        }
      });

      strapi.log.info('[load-cart] Shopping carts found:', { 
        count: shoppingCarts?.length || 0,
        cartId: shoppingCarts?.[0]?.id,
        itemsCount: shoppingCarts?.[0]?.items?.length || 0
      });

      // Add shopping cart and user document to ctx.state
      ctx.state.shoppingCart = shoppingCarts && shoppingCarts.length > 0 ? shoppingCarts[0] : null;
      ctx.state.userDocument = userDocument;

      strapi.log.info('[load-cart] Middleware completed successfully');
      await next();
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
  };
};

