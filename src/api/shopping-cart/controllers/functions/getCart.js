/**
 * Get Shopping Cart Function
 * 
 * This function retrieves the user's shopping cart with all items and populated relations
 */

const getCart = async (ctx, strapi) => {
  try {
    // Get shopping cart from ctx.state (loaded by middleware)
    const shoppingCart = ctx.state.shoppingCart;
    const user = ctx.state.user;

    // If no cart exists, return empty cart structure
    if (!shoppingCart) {
      return {
        "shopping-cart": null,
        message: 'No shopping cart found for this user'
      };
    }

    strapi.log.info(`Retrieved shopping cart for user ${user.id}`);

    return {
      data: {
        "shopping-cart": shoppingCart,
        "message": "Shopping cart retrieved successfully"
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

module.exports = getCart;

