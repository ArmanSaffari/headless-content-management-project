/**
 * Add Item to Cart Function
 * 
 * This function will add an item to the user's shopping cart
 */

const { use } = require("react");

const addItemToCart = async (ctx, strapi) => {
  try {
    // Get shopping cart and user data from ctx.state (loaded by middleware)
    let shoppingCart = ctx.state.shoppingCart;
    const user = ctx.state.user;

    
    // Validate payload - check for items array
    const { items } = ctx.request.body;

    if (!items || !Array.isArray(items)) {
      return ctx.badRequest('Items must be an array');
    }

    if (items.length === 0) {
      return ctx.badRequest('Items array cannot be empty');
    }

    // Validate each item has required fields
    const validItemTypes = ["donation-campaign", "attendee", "event", "donation", "subscription", "subscription-type", "package"];
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      
      if (!item.itemType) {
        return ctx.badRequest(`Item at index ${i} is missing required field: itemType`);
      }

      if (!item.documentId) {
        return ctx.badRequest(`Item at index ${i} is missing required field: documentId`);
      }

      if (!validItemTypes.includes(item.itemType)) {
        return ctx.badRequest(`Item at index ${i} has invalid itemType. Must be one of: ${validItemTypes.join(', ')}`);
      }
    }

    // Validate related entities exist for each item and fetch their data
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      
      // Check for event or attendee
      if (['event','attendee'].includes(item.itemType)) {

        let foundEvent = await strapi.documents('api::event.event').findOne({
          documentId: item.documentId
        });

        if (!foundEvent) {
          return ctx.badRequest(`Item at index ${i} of type '${item.itemType}': Event with documentId '${item.documentId}' not found`);
        } else {
          item.data = foundEvent;
          item.exactItemType = "event";
        }
      } else if (['subscription-type','subscription','package'].includes(item.itemType)) {
        let foundSubscriptionType = await strapi.documents('api::subscription-type.subscription-type').findOne({
          documentId: item.documentId
        });
        
        if (!foundSubscriptionType) {
          return ctx.badRequest(`Item at index ${i} of type '${item.itemType}': Subscription type with documentId '${item.documentId}' not found`);
        } else {
          item.data = foundSubscriptionType;
          item.exactItemType = "subscription-type";
        }
      } else if (['donation-campaign','donation'].includes(item.itemType)) {
        let foundDonationCampaign = await strapi.documents('api::donation-campaign.donation-campaign').findOne({
          documentId: item.documentId
        });
        
        if (!foundDonationCampaign) {
          return ctx.badRequest(`Item at index ${i} of type '${item.itemType}': Donation campaign with documentId '${item.documentId}' not found`);
        } else {
          item.data = foundDonationCampaign;
          item.exactItemType = "donation-campaign";
        }
      }
    }

    // If no cart exists, create an empty one
    if (!shoppingCart) {
      shoppingCart = await strapi.documents('api::shopping-cart.shopping-cart').create({
        data: {
          user: user.documentId,
          originalTotalPrice: 0,
          discountPercentage: 0,
          discountedTotalPrice: 0,
        }
      });

      // shoppingCart = await strapi.documents('api::shopping-cart.shopping-cart').update({
      //   documentId: newCart.documentId
      // });
      strapi.log.info(`Created new shopping cart for user ${user.id}`);
    }

    // Prepare items data for creation
    const itemsToCreate = [];

    for (const item of items) {
      const itemData = {
        shopping_cart: shoppingCart.documentId,
        name: item?.data?.title || item?.data?.name || `${item.itemType}-${item.documentId}`,
        itemType: item.exactItemType,
        originalItemPrice: item?.data?.base_price || item.base_price || 0,
        discountPercentage: 0,
        discountAmount: 0,
        discountedItemPrice: item?.data?.base_price || item.base_price || 0,
        event: item.exactItemType === 'event' ? item.documentId : null,
        subscription_type: item.exactItemType === 'subscription-type' ? item.documentId : null,
        donation_campaign: item.exactItemType === 'donation-campaign' ? item.documentId : null
      };

      itemsToCreate.push(itemData);
    }
    
    // Create new items
    const createdItems = [];
    for (const itemData of itemsToCreate) {
      const createdItem = await strapi.documents('api::shopping-cart-item.shopping-cart-item').create({data: itemData});
      createdItems.push(createdItem);
    }
  
    const updatedCart = await strapi.documents('api::shopping-cart.shopping-cart').findOne({
      documentId: shoppingCart.documentId,
      populate: ["items.event", "items.subscription-type", "items.donation-campaign"]
    });

    // const discounts = await applyDiscount({
    //   user_documentId: user.documentId,
    //   shopping_cart: updatedCart
    // }, strapi);

    // strapi.log.info(`Added ${createdItems.length} item(s) to shopping cart for user ${user.id}`);

    return {
      data: {
        "shopping-cart": updatedCart,
        message: `Successfully added ${createdItems.length} item(s) to cart`,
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

module.exports = addItemToCart;

