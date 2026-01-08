/**
 * Remove Item from Cart Function
 * 
 * This function will remove a specific item from the user's shopping cart
 */

const removeItemFromCart = async (ctx, strapi) => {
  try {
    console.log("removeItemFromCart");
    const { itemId } = ctx.params;
    console.log("itemId", itemId);

    // Get shopping cart and user data from ctx.state (loaded by middleware)
    const shoppingCart = ctx.state.shoppingCart;
    const user = ctx.state.user;

    // If itemId was not included return error
    if (!itemId) {
      return ctx.badRequest('Item ID is required');
    }

    // If no shopping cart exists, return error
    if (!shoppingCart) {
      return ctx.notFound('Shopping cart not found for this user');
    }

    // Check if the item exists in the cart
    const itemExists = shoppingCart.items?.some(item => item.documentId === itemId);

    if (!itemExists) {
      return ctx.notFound('Item not found in shopping cart');
    }

    // Update the shopping cart with the new items array
    const deletedItem = await strapi.documents('api::shopping-cart-item.shopping-cart-item').delete({
      documentId: itemId
    });

    console.log("deletedItem", deletedItem);

    const updatedCart = await strapi.documents('api::shopping-cart.shopping-cart').findOne({
      documentId: shoppingCart.documentId,
      populate: ["items.event", "items.subscription-type", "items.donation-campaign"]
    });

    console.log("updatedCart", updatedCart);

    return {
      data: {
        "shopping-cart": updatedCart,
        message: 'Item removed from cart successfully'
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

module.exports = removeItemFromCart;

