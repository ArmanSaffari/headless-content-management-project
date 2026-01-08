/**
 * Clear Cart Function
 * 
 * This function will remove all items from the user's shopping cart
 */

const clearCart = async (ctx, strapi) => {
  try {
    // Get shopping cart and user data from ctx.state (loaded by middleware)
    const shoppingCart = ctx.state.shoppingCart;
    const user = ctx.state.user;

    // If there's no shopping cart, just return success
    if (!shoppingCart) {
      return {
        success: true,
        message: 'Cart cleared successfully (no cart found)'
      };
    }

    // If there's a shopping cart, clear all items from it
    if (shoppingCart.items && shoppingCart.items.length > 0) {
      // Delete all items permanently
      for (const item of shoppingCart.items) {
        await strapi.documents('api::shopping-cart-item.shopping-cart-item').delete({
          documentId: item.documentId
        });
      }

      strapi.log.info(`Cart cleared for user ${user.id} - ${shoppingCart.items.length} items removed`);
    }

    const updatedCart = await strapi.documents('api::shopping-cart.shopping-cart').findOne({
      documentId: shoppingCart.documentId,
      populate: ["items.event", "items.subscription-type", "items.donation-campaign"]
    });

    return {
      data: {
        "shopping-cart": updatedCart,
        message: 'Cart cleared successfully'
      }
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
};

module.exports = clearCart;

