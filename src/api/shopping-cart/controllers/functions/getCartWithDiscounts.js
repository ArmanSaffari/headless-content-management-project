/**
 * Get Shopping Cart With Discounts Function
 * 
 * This function retrieves the user's shopping cart and applies subscription discounts
 */

const applyDiscount = require('../../../../utils/subscription/applyDiscount');

const getCartWithDiscounts = async (ctx, strapi) => {
  try {
    // Get shopping cart and user data from ctx.state (loaded by middleware)
    const shoppingCart = ctx.state.shoppingCart;
    const userDocument = ctx.state.userDocument;
    const user = ctx.state.user;

    // If no cart exists, return empty result
    if (!shoppingCart) {
      return {
        success: true,
        cart: null,
        discounts: null,
        message: 'No shopping cart found for this user'
      };
    }

    // Apply discounts using the applyDiscount function
    const discountResults = await applyDiscount({
      user_documentId: userDocument.documentId,
      shopping_cart_documentId: shoppingCart.documentId,
      items: shoppingCart.items || []
    }, strapi);

    strapi.log.info(`Applied discounts for user ${user.id}`);

    return {
      success: true,
      "shopping-cart": shoppingCart,
      discounts: discountResults
    };

  } catch (error) {
    strapi.log.error('Error applying discounts to shopping cart:', error);
    return ctx.internalServerError('Failed to apply discounts to shopping cart');
  }
};

module.exports = getCartWithDiscounts;

