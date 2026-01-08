/**
 * Create Order Without Subscription Function
 * 
 * This function:
 * 1. Checks if user is authenticated (optional)
 * 2. Creates order with or without user based on authentication
 * 3. Creates order-item for the event
 * 4. Returns order details
 */

const createOrderWithoutSubscription = async (ctx, eventId, strapi) => {
  try {
    // Extract user from context (optional - may be null for unauthenticated users)
    const user = ctx.state.user;
    
    // Get event details for pricing and validation
    const event = await strapi.entityService.findOne('api::event.event', eventId, {
      populate: ['ticket_type']
    });

    if (!event) {
      return ctx.notFound('Event not found');
    }

    // Get base price from event (you may need to adjust this based on your pricing logic)
    const basePrice = event.base_price || 0;

    // Create order data
    const orderData = {
      date: new Date(),
      totalPrice: basePrice,
      orderStatus: 'pending'
    };

    // Add user to order if authenticated
    if (user) {
      orderData.user = user.id;
      strapi.log.info(`Creating order for authenticated user: ${user.id}`);
    } else {
      strapi.log.info('Creating order for unauthenticated user');
    }

    // Create order
    const order = await strapi.entityService.create('api::order.order', {
      data: orderData
    });

    // Create order-item for the event
    const orderItemData = {
      name: event.title || 'Event Ticket',
      itemType: 'attendee', // Using 'attendee' as the item type for events
      itemPrice: basePrice,
      order: order.id
      // Note: We're not linking to subscription since this is without subscription
    };

    const orderItem = await strapi.entityService.create('api::order-item.order-item', {
      data: orderItemData
    });

    // Fetch complete order with populated data
    const completeOrder = await strapi.entityService.findOne('api::order.order', order.id, {
      populate: ['user', 'order_items']
    });

    strapi.log.info(`Order created successfully for event ${eventId}${user ? ` by user ${user.id}` : ' (unauthenticated)'}`);

    return {
      success: true,
      order: completeOrder,
      orderItem: orderItem,
      message: user ? 'Order created successfully for authenticated user' : 'Order created successfully for unauthenticated user'
    };

  } catch (error) {
    strapi.log.error('Error creating order without subscription:', error);
    return ctx.internalServerError('Failed to create order');
  }
};

module.exports = createOrderWithoutSubscription;
