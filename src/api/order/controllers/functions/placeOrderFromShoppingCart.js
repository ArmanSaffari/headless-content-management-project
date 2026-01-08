/**
 * Place Order From Shopping Cart Function
 * 
 * This function:
 * 1. Gets user from ctx.state (loaded by middleware)
 * 2. Extracts items array, optional donationAmount and donationCampaignDocumentId from payload
 * 3. Each item in the array must have: documentId (of shopping-cart-item), firstName, lastName
 * 4. Creates an order and order-items based on the provided items
 * 5. Sets order status to 'confirmed' if total price is 0, otherwise 'pending'
 */
const clearCart = require('../../../shopping-cart/controllers/functions/clearCart');

const placeOrderFromShoppingCart = async (ctx, strapi) => {
  try {
    
    // Get user data from ctx.state (loaded by middleware)
    const user = ctx.state.user;

    // Validate user exists
    if (!user) {
      strapi.log.error('Validation failed: User not found in context');
      return ctx.unauthorized('User authentication required');
    }

    // Extract items array and optional donation fields from payload
    const { items, donationAmount, donationCampaignDocumentId } = ctx.request.body || {};

    // Validate items array exists and is not empty
    if (!items || !Array.isArray(items)) {
      strapi.log.error('Validation failed: items must be an array');
      return ctx.badRequest('items must be an array');
    }

    if (items.length === 0) {
      strapi.log.error('Validation failed: items array is empty');
      return ctx.badRequest('items array cannot be empty');
    }

    // Validate each item has required fields
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.documentId) {
        strapi.log.error(`Validation failed: items[${i}] missing documentId`);
        return ctx.badRequest(`items[${i}] must have documentId`);
      }
      if (!item.firstName) {
        strapi.log.error(`Validation failed: items[${i}] missing firstName`);
        return ctx.badRequest(`items[${i}] must have firstName`);
      }
      if (!item.lastName) {
        strapi.log.error(`Validation failed: items[${i}] missing lastName`);
        return ctx.badRequest(`items[${i}] must have lastName`);
      }
    }

    // Fetch user's shopping cart
    strapi.log.info('Fetching user shopping cart');
    const userShoppingCart = await strapi.documents('api::shopping-cart.shopping-cart').findFirst({
      filters: {
        user: {
          documentId: user.documentId
        }
      },
      populate: {
        items: {
          populate: ['event', 'subscription-type', 'donation-campaign']
        }
      }
    });

    if (!userShoppingCart) {
      strapi.log.error('Validation failed: User shopping cart not found');
      return ctx.notFound('Shopping cart not found for user');
    }

    strapi.log.info('✓ User shopping cart found:', {
      documentId: userShoppingCart.documentId,
      originalTotalPrice: userShoppingCart.originalTotalPrice,
      discountedTotalPrice: userShoppingCart.discountedTotalPrice,
      itemsCount: userShoppingCart.items?.length || 0
    });

    // Fetch shopping cart items by documentId and verify they belong to user's cart
    const shoppingCartItems = [];
    for (const item of items) {
      const cartItem = await strapi.documents('api::shopping-cart-item.shopping-cart-item').findOne({
        documentId: item.documentId,
        populate: ["event", "subscription-type", "donation-campaign", "shopping_cart"]
      });

      if (!cartItem) {
        strapi.log.error('Validation failed: Shopping cart item not found:', item.documentId);
        return ctx.notFound(`Shopping cart item not found: ${item.documentId}`);
      }

      // Verify that the shopping cart item belongs to the user's shopping cart
      if (!cartItem.shopping_cart || cartItem.shopping_cart.documentId !== userShoppingCart.documentId) {
        strapi.log.error('Validation failed: Shopping cart item does not belong to user cart:', {
          itemDocumentId: item.documentId,
          itemCartId: cartItem.shopping_cart?.documentId,
          userCartId: userShoppingCart.documentId
        });
        return ctx.forbidden(`Shopping cart item ${item.documentId} does not belong to your cart`);
      }

      // Add firstName and lastName to the cart item
      cartItem.firstName = item.firstName;
      cartItem.lastName = item.lastName;
      
      // Add additional cart-level information
      cartItem.cartDiscountPercentage = userShoppingCart.discountPercentage;
      cartItem.cartDiscountAmount = userShoppingCart.discountAmount;
      
      shoppingCartItems.push(cartItem);
    }

    strapi.log.info('✓ Fetched and validated shopping cart items:', {
      count: shoppingCartItems.length,
      items: shoppingCartItems.map(item => ({
        documentId: item.documentId,
        firstName: item.firstName,
        lastName: item.lastName,
        itemType: item.itemType,
        originalItemPrice: item.originalItemPrice,
        discountedItemPrice: item.discountedItemPrice
      }))
    });

    strapi.log.info('Request payload:', {
      donationAmount,
      donationCampaignDocumentId
    });

    // Validate that both donation fields are provided together or neither
    const hasDonationAmount = donationAmount !== undefined && donationAmount !== null;
    const hasDonationCampaign = donationCampaignDocumentId !== undefined && donationCampaignDocumentId !== null;

    if (hasDonationAmount !== hasDonationCampaign) {
      strapi.log.error('Validation failed: Both donationAmount and donationCampaignDocumentId must be provided together');
      return ctx.badRequest('Both donationAmount and donationCampaignDocumentId must be provided together');
    }

    // Validate donationAmount is a number
    if (hasDonationAmount && typeof donationAmount !== 'number') {
      strapi.log.error('Validation failed: donationAmount must be a number');
      return ctx.badRequest('donationAmount must be a number');
    }

    // Validate donation amount is positive
    if (hasDonationAmount && donationAmount <= 0) {
      strapi.log.error('Validation failed: donationAmount must be greater than 0');
      return ctx.badRequest('donationAmount must be greater than 0');
    }

    // Validate donation campaign if provided
    let donationCampaign = null;
    if (hasDonationCampaign) {
      donationCampaign = await strapi.documents('api::donation-campaign.donation-campaign').findOne({
        documentId: donationCampaignDocumentId
      });

      if (!donationCampaign) {
        strapi.log.error('Validation failed: Donation campaign not found:', donationCampaignDocumentId);
        return ctx.notFound('Donation campaign not found');
      }
      strapi.log.info('✓ Donation campaign found:', {
        id: donationCampaign.id,
        documentId: donationCampaign.documentId,
        name: donationCampaign.name
      });
    }

    // Calculate original and discounted total prices separately from cart items
    const originalTotalPrice = shoppingCartItems.reduce((acc, item) => {
      return acc + (item.originalItemPrice || 0);
    }, 0);

    const discountedTotalPrice = shoppingCartItems.reduce((acc, item) => {
      return acc + (item.discountedItemPrice || 0);
    }, 0);

    strapi.log.info('Calculated prices from items:', {
      originalTotalPrice,
      discountedTotalPrice
    });

    // Add donation amount if provided
    let finalOriginalPrice = originalTotalPrice;
    let finalDiscountedPrice = discountedTotalPrice;

    if (donationAmount && donationAmount > 0) {
      finalOriginalPrice += donationAmount;
      finalDiscountedPrice += donationAmount;
      strapi.log.info('Added donation amount to totals:', {
        donationAmount,
        finalOriginalPrice,
        finalDiscountedPrice
      });
    }

    // Determine order status based on discounted total price
    const orderStatus = finalDiscountedPrice === 0 ? 'confirmed' : 'pending';

    strapi.log.info('Order details:', {
      originalTotalPrice: finalOriginalPrice,
      discountedTotalPrice: finalDiscountedPrice,
      orderStatus
    });

    // STEP 1: Create order using Documents API
    strapi.log.info('[STEP 1] Creating order');
    const orderData = {
      user: user.documentId,
      date: new Date(),
      totalPrice: finalDiscountedPrice,
      orderStatus: orderStatus
    };

    if (hasDonationCampaign) {
      orderData.donationCampaign = donationCampaign.documentId;
      orderData.donationAmount = donationAmount;
    }

    const order = await strapi.documents('api::order.order').create({
      data: orderData
    });

    strapi.log.info('[STEP 1] ✓ Order created:', {
      id: order.id,
      documentId: order.documentId,
      totalPrice: order.totalPrice,
      orderStatus: order.orderStatus,
      donationAmount: donationAmount || 0,
    });

    // STEP 2: Create order-items from shopping cart items
    strapi.log.info('[STEP 2] Creating order items from cart items');
    const orderItemsToCreate = [];

    for (const cartItem of shoppingCartItems) {

      let itemType = null;
      if (['attendee','event'].includes(cartItem.itemType)) {
        itemType = 'attendee';
      } else if (['subscription','subscription-type'].includes(cartItem.itemType)) {
        itemType = 'subscription';
      } else if (['donation','donation-campaign'].includes(cartItem.itemType)) {
        itemType = 'donation';
      }

      if (!itemType) {
        strapi.log.error('Validation failed: Invalid item type:', cartItem.itemType);
        return ctx.badRequest('Invalid item type');
      }

      // Create attendee if itemType is 'attendee'
      let attendee = null;
      if (itemType === 'attendee') {
        if (!cartItem.event ) {
          strapi.log.error('Validation failed: Event is required for event/attendee items');
          return ctx.badRequest('Event is required for attendee items');
        }

        strapi.log.info('Creating attendee for cart item:', {
          firstName: cartItem.firstName,
          lastName: cartItem.lastName,
          eventId: cartItem.event.documentId
        });

        attendee = await strapi.documents('api::attendee.attendee').create({
          data: {
            first_name: cartItem?.firstName ,
            last_name: cartItem.lastName,
            event: cartItem.event.documentId,
            order: order.documentId,
            user: user.documentId
          }
        });

        if (!attendee) {
          strapi.log.error('Error creating attendee for cart item:', {
            cartItem: cartItem,
            order: order,
            user: user
          });
          return ctx.badRequest('Error creating attendee for cart item');
        }
      }
      
      const orderItemData = {
        name: cartItem.name,
        itemType: itemType,
        itemPrice: cartItem.discountedItemPrice || cartItem.originalItemPrice || 0,
        order: order.documentId,
        event: cartItem.event?.documentId || null,
        subscription: null,
        donation_campaign: null,
        attendee: attendee?.documentId
      };

      orderItemsToCreate.push(orderItemData);
    }

    // Create all order items
    const createdOrderItems = [];
    for (const orderItemData of orderItemsToCreate) {
      const orderItem = await strapi.documents('api::order-item.order-item').create({
        data: orderItemData
      });
      createdOrderItems.push(orderItem);
      strapi.log.info('✓ Created order-item:', {
        id: orderItem.id,
        name: orderItem.name,
        itemType: orderItem.itemType,
        itemPrice: orderItem.itemPrice,
        attendeeId: orderItem.attendee?.documentId || null
      });
    }

    strapi.log.info('[STEP 2] ✓ Created order items:', createdOrderItems.length);

    // STEP 3: Create donation order-item if donation amount provided
    if (donationAmount && donationAmount > 0 && donationCampaign) {
      strapi.log.info('[STEP 3] Creating donation order-item');
      
      const donationOrderItemData = {
        name: donationCampaign.name || 'Donation',
        itemType: 'donation-campaign',
        itemPrice: donationAmount,
        order: order.id,
        donation_campaign: donationCampaign.id
      };

      const donationOrderItem = await strapi.documents('api::order-item.order-item').create({
        data: donationOrderItemData
      });

      createdOrderItems.push(donationOrderItem);
      
      strapi.log.info('[STEP 3] ✓ Donation order-item created:', {
        id: donationOrderItem.id,
        name: donationOrderItem.name,
        itemPrice: donationOrderItem.itemPrice
      });
    }

    // STEP 4: Fetch complete order with populated data
    strapi.log.info('[STEP 4] Fetching complete order with populated data');
    const completeOrder = await strapi.documents('api::order.order').findOne({
      documentId: order.documentId,
      populate: {
        user: {
          fields: ['id', 'documentId', 'username', 'email']
        },
        "order_items": {
          populate: ['attendee', 'subscription', 'donation_campaign']
        }
      }
    });

    strapi.log.info('[STEP 4] ✓ Complete order fetched:', {
      orderId: completeOrder.id,
      orderDocumentId: completeOrder?.documentId,
      orderItemsCount: completeOrder?.order_items?.length || 0
    });

    strapi.log.info('✅ Order placed successfully from shopping cart:', {
      orderId: order.id,
      orderDocumentId: order.documentId,
      originalTotalPrice: finalOriginalPrice,
      discountedTotalPrice: finalDiscountedPrice,
      orderStatus: order.orderStatus,
      orderItemsCount: createdOrderItems.length
    });

    if (completeOrder) {
      ctx.state.shoppingCart = userShoppingCart;
      // Isolated error handling - don't fail order if cart clearing fails
      try {
        await clearCart(ctx, strapi);
      } catch (clearCartError) {
        // Log the error but don't fail the order - order was placed successfully
        strapi.log.error('Failed to clear cart after order placement:', clearCartError);
      }
    }

    return {
      success: true,
      order: completeOrder,
      message: 'Order placed successfully from shopping cart'
    };

  } catch (error) {
    strapi.log.error('❌ ERROR placing order from shopping cart:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return {
      success: false,
      status: error.status || 500,
      message: 'Failed to place order from shopping cart',
      error: error.message || 'An unexpected error occurred while placing order from shopping cart'
    };
  }
};

module.exports = placeOrderFromShoppingCart;

