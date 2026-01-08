const getUserActiveSubscriptions = require('../../api/patron/controllers/functions/getUserActiveSubscriptions');

const applyDiscount = async ({ user_documentId, shopping_cart }, strapi) => {
  try {
    const subscriptions = await getUserActiveSubscriptions({ user_documentId }, strapi);

    let items = shopping_cart?.items ||  shopping_cart?.data?.items || [];
    items = items.sort((a, b) => b.originalItemPrice - a.originalItemPrice);

    const activeSubscriptions = subscriptions.filter(subscription => subscription.status === 'active');
    
    if (!activeSubscriptions || activeSubscriptions.length === 0) {
      return {
        discounts: [],
        message: 'No active subscriptions found'
      };
    }

    const fixedPriceSubscriptions = activeSubscriptions.filter(subscription => subscription.type === 'fixed-price');
    const discountPercentageSubscriptions = activeSubscriptions.filter(subscription => subscription.type === 'discount-percentage');


    // apply fixed price discounts
    // next phase of development
    
    // apply discount percentage discounts
    //(1) check which one of events are valid for the subscription
    //(2) check if the number of valid events for the subscription meets the minimum number
    //(3) if the number of valid events for the subscription meets the minimum number, apply the discount percentage

    return true;

  } catch (error) {
    strapi.log.error('Error in applyDiscount function:', error);
    throw error;
  }
};

module.exports = applyDiscount;

