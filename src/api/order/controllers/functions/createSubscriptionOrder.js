/**
 * Create Subscription Order Function
 * 
 * This function:
 * 1. Validates user authentication
 * 2. Checks if user already has a valid subscription with the same subscription-type
 * 3. Validates subscription-type availability (start_at and end_at)
 * 4. Creates a new subscription connected to subscription-type and user
 * 5. Creates order with order-item including relation with the new subscription
 * 6. Order status is set to pending
 */

const createSubscriptionOrder = async (ctx, strapi) => {
  try {
    strapi.log.info('=== CREATE SUBSCRIPTION ORDER - START ===');
    
    // Extract user from context (from auth middleware)
    const user = ctx.state.user;
    const { subscriptionTypeDocumentId, userDocumentId } = ctx.request.body;

    strapi.log.info('Request payload:', {
      subscriptionTypeDocumentId,
      userDocumentId,
      authenticatedUserId: user?.id,
      authenticatedUserDocumentId: user?.documentId
    });

    if (user) {
      userDocumentId = user.documentId;
      isAdmin = user.isAdmin === true;
    }

    if (!subscriptionTypeDocumentId) {
      strapi.log.error('Validation failed: Subscription type documentId is required');
      return ctx.badRequest('Subscription type documentId is required');
    }

    if (!userDocumentId) {
      strapi.log.error('Validation failed: User Id is required');
      return ctx.badRequest('User Id is required');
    }

    // Fetch subscription type by documentId using Documents API
    strapi.log.info('[FETCH] Fetching subscription type:', subscriptionTypeDocumentId);
    const subscriptionType = await strapi.documents('api::subscription-type.subscription-type').findOne({
      documentId: subscriptionTypeDocumentId,
      populate: ['rules']
    });

    if (!subscriptionType) {
      strapi.log.error('[FETCH] Subscription type not found:', subscriptionTypeDocumentId);
      return ctx.notFound('Subscription type not found');
    }
    strapi.log.info('[FETCH] ✓ Subscription type found:', {
      id: subscriptionType.id,
      documentId: subscriptionType.documentId,
      name: subscriptionType.name,
      price: subscriptionType.price
    });

    // Validate subscription-type start_at and end_at
    const now = new Date();
    
    if (subscriptionType.start_at) {
      const startAt = new Date(subscriptionType.start_at);
      if (startAt > now) {
        strapi.log.error('[VALIDATION] Subscription type is not yet available');
        return ctx.badRequest('Subscription type is not yet available');
      }
    }

    if (subscriptionType.end_at) {
      const endAt = new Date(subscriptionType.end_at);
      if (endAt < now) {
        strapi.log.error('[VALIDATION] Subscription type is no longer available');
        return ctx.badRequest('Subscription type is no longer available');
      }
    }

    // Fetch target user
    strapi.log.info('[FETCH] Fetching target user:', userDocumentId);
    const targetUser = await strapi.db.query('plugin::users-permissions.user').findOne({
      where: { documentId: userDocumentId }
    });

    if (!targetUser) {
      strapi.log.error('[FETCH] User not found:', userDocumentId);
      return ctx.notFound('User not found');
    }
    strapi.log.info('[FETCH] ✓ Target user found:', {
      id: targetUser.id,
      documentId: targetUser.documentId,
      email: targetUser.email
    });
    // Check if user already has a valid subscription with this subscription-type using Documents API
    strapi.log.info('[CHECK] Checking for existing subscriptions');
    const existingSubscriptions = await strapi.documents('api::subscription.subscription').findMany({
      filters: {
        user: targetUser.id,
        subscription_type: subscriptionType.id,
        deletedAt: null
      },
      populate: ['order'],
      sort: { createdAt: 'desc' }
    });
    strapi.log.info('[CHECK] Found existing subscriptions:', existingSubscriptions.length);

    // Validate existing subscriptions
    for (const existingSub of existingSubscriptions) {
      // Check if the order is confirmed/approved
      if (existingSub.order && existingSub.order.orderStatus === 'confirmed') {
        // Check if subscription dates are still valid
        const subStartDate = existingSub.start_date ? new Date(existingSub.start_date) : null;
        const subEndDate = existingSub.end_date ? new Date(existingSub.end_date) : null;

        if (subStartDate && subEndDate) {
          // Check if current date is within subscription period
          if (subStartDate <= now && subEndDate >= now) {
            strapi.log.error('[CHECK] User already has a valid active subscription');
            return ctx.badRequest('User already has a valid active subscription with this subscription type');
          }
        }
      }
    }
    strapi.log.info('[CHECK] ✓ No active subscriptions found, proceeding with creation');

    // Calculate subscription dates based on validity period
    const subscriptionStartDate = new Date();
    let subscriptionEndDate = null;

    if (subscriptionType.validity_period_type && subscriptionType.validity_period_value) {
      subscriptionEndDate = new Date(subscriptionStartDate);
      
      switch (subscriptionType.validity_period_type) {
        case 'days':
          subscriptionEndDate.setDate(subscriptionEndDate.getDate() + subscriptionType.validity_period_value);
          break;
        case 'months':
          subscriptionEndDate.setMonth(subscriptionEndDate.getMonth() + subscriptionType.validity_period_value);
          break;
        case 'years':
          subscriptionEndDate.setFullYear(subscriptionEndDate.getFullYear() + subscriptionType.validity_period_value);
          break;
      }
    }

    // STEP 1: Create new subscription using Documents API
    const subscriptionData = {
      user: targetUser.id,
      subscription_type: subscriptionType.id,
      start_date: subscriptionStartDate,
      end_date: subscriptionEndDate,
      remaining_uses: subscriptionType.event_limit || null
    };

    strapi.log.info('[STEP 1] Creating subscription with data:', JSON.stringify(subscriptionData, null, 2));
    const subscription = await strapi.documents('api::subscription.subscription').create({
      data: subscriptionData
    });
    strapi.log.info('[STEP 1] ✓ Subscription created:', {
      id: subscription.id,
      documentId: subscription.documentId,
      userId: subscription.user?.id || subscription.user
    });

    // STEP 2: Create order using Documents API
    let orderData = {};
    if (subscriptionType.type === 'fixed-price') {
      orderData = {
        user: targetUser.id,
        date: new Date(),
        totalPrice: subscriptionType.price || 0,
        orderStatus: 'pending'
      };
    } else if (subscriptionType.type === 'discount-percentage') {
      orderData = {
        user: targetUser.id,
        date: new Date(),
        totalPrice: subscriptionType.price || 0,
        orderStatus: (!subscriptionType.price || subscriptionType.price === 0) ? 'confirmed' : 'pending'
      };
    } else {
      return ctx.badRequest('Invalid subscription type');
    }
    
    const order = await strapi.documents('api::order.order').create({
      data: orderData
    });

    // STEP 3: Create order-item for the subscription using Documents API
    const orderItemData = {
      name: subscriptionType.name || 'Subscription',
      itemType: 'subscription',
      itemPrice: subscriptionType.price || 0,
      order: order.id,
      subscription: subscription.id
    };

    strapi.log.info('[STEP 3] Creating order-item with data:', JSON.stringify(orderItemData, null, 2));
    const orderItem = await strapi.documents('api::order-item.order-item').create({
      data: orderItemData
    });
    strapi.log.info('[STEP 3] ✓ Order-item created:', {
      id: orderItem.id,
      documentId: orderItem.documentId,
      name: orderItem.name,
      itemType: orderItem.itemType,
      itemPrice: orderItem.itemPrice
    });

    // STEP 4: Update subscription with order reference using Documents API
    strapi.log.info('[STEP 4] Updating subscription with order reference:', {
      subscriptionDocumentId: subscription.documentId,
      orderId: order.id
    });
    await strapi.documents('api::subscription.subscription').update({
      documentId: subscription.documentId,
      data: {
        order: order.id
      }
    });
    strapi.log.info('[STEP 4] ✓ Subscription updated with order reference');

    // STEP 5: Fetch complete order with populated data using Documents API
    strapi.log.info('[STEP 5] Fetching complete order with populated data');
    const completeOrder = await strapi.documents('api::order.order').findOne({
      documentId: order.documentId,
      populate: {
        user: true,
        order_items: {
          populate: ['subscription']
        }
      }
    });
    strapi.log.info('[STEP 5] ✓ Complete order fetched:', {
      orderId: completeOrder.id,
      orderDocumentId: completeOrder.documentId,
      orderItemsCount: completeOrder.order_items?.length || 0
    });

    strapi.log.info('✅ Subscription order created successfully:', {
      subscriptionTypeDocumentId,
      userId: targetUser.id,
      subscriptionId: subscription.id,
      orderId: order.id,
      orderItemId: orderItem.id
    });

    return {
      success: true,
      order: completeOrder,
      // subscription: subscription,
      // orderItem: orderItem,
      message: 'Subscription order created successfully'
    };

  } catch (error) {
    strapi.log.error('❌ ERROR creating subscription order:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return ctx.internalServerError('Failed to create subscription order');
  }
};

module.exports = createSubscriptionOrder;

