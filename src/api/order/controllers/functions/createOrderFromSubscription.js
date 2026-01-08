/**
 * Create Order from Subscription Function
 * 
 * This function:
 * 1. Validates user authentication and admin status
 * 2. Checks subscription ownership for non-admin users
 * 3. Validates subscription criteria
 * 4. Creates order with order-item for the subscription
 */

const { validateSubscriptionCriteria } = require('./validateSubscriptionCriteria');

const createOrderFromSubscription = async (ctx, subscriptionId, eventId, strapi) => {
  try {
    // Extract user from context (from auth middleware)
    const user = ctx.state.user;
    
    if (!user) {
      return ctx.unauthorized('User authentication required');
    }

    // Get userDocumentId from payload
    const { userDocumentId } = ctx.request.body;

    // Determine which user to use (for admin, can specify another user)
    const targetUserDocumentId = userDocumentId || user.documentId;
    
    // Check if user is admin
    const isAdmin = user.isAdmin === true;
    
    // If not admin and trying to create for another user, deny
    if (!isAdmin && userDocumentId && userDocumentId !== user.documentId) {
      return ctx.forbidden('You can only create orders for yourself');
    }

    // Fetch target user
    const targetUser = await strapi.db.query('plugin::users-permissions.user').findOne({
      where: { documentId: targetUserDocumentId }
    });

    if (!targetUser) {
      return ctx.notFound('User not found');
    }
    
    // Fetch subscription with related data
    const subscription = await strapi.entityService.findOne('api::subscription.subscription', subscriptionId, {
      populate: ['user', 'subscription_type']
    });

    if (!subscription) {
      return ctx.notFound('Subscription not found');
    }

    // For non-admin users, verify subscription ownership
    if (!isAdmin) {
      if (subscription.user?.id !== targetUser.id) {
        return ctx.forbidden('You can only create orders for your own subscriptions');
      }
    }

    // Validate subscription criteria
    const criteriaValidation = await validateSubscriptionCriteria(subscription, eventId, strapi);
    
    if (!criteriaValidation.success) {
      return ctx.badRequest(criteriaValidation.message);
    }

    // Get subscription type for pricing
    const subscriptionType = subscription.subscription_type;
    if (!subscriptionType) {
      return ctx.badRequest('Subscription type not found');
    }

    // Create order
    const orderData = {
      user: targetUser.id,
      date: new Date(),
      totalPrice: subscriptionType.price || 0,
      orderStatus: 'pending'
    };

    const order = await strapi.entityService.create('api::order.order', {
      data: orderData
    });

    // Create order-item for the subscription
    const orderItemData = {
      name: subscriptionType.name || 'Subscription',
      itemType: 'subscription',
      itemPrice: subscriptionType.price || 0,
      order: order.id,
      subscription: subscriptionId
    };

    const orderItem = await strapi.entityService.create('api::order-item.order-item', {
      data: orderItemData
    });

    // Update subscription with order reference
    await strapi.entityService.update('api::subscription.subscription', subscriptionId, {
      data: {
        order: order.id
      }
    });

    // Fetch complete order with populated data
    const completeOrder = await strapi.entityService.findOne('api::order.order', order.id, {
      populate: ['user', 'order_items', 'order_items.subscription']
    });

    strapi.log.info(`Order created successfully for subscription ${subscriptionId} for user ${targetUser.id}`);

    return {
      success: true,
      order: completeOrder,
      orderItem: orderItem,
      message: 'Order created successfully'
    };

  } catch (error) {
    strapi.log.error('Error creating order from subscription:', error);
    return ctx.internalServerError('Failed to create order from subscription');
  }
};

module.exports = createOrderFromSubscription;
