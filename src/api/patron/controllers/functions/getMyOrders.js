/**
 * Get My Orders Function
 * 
 * This function fetches all orders for the authenticated user
 * with populated order items and their relations (event, subscription_type, donation_campaign).
 * Supports pagination and sorting like standard Strapi endpoints.
 */

async function getMyOrders(ctx, strapi) {
  try {
    // Get the authenticated user from context
    const user = ctx.state.user;

    if (!user) {
      return ctx.unauthorized('User authentication required');
    }

    // Parse query parameters
    const { 
      pagination = { page: 1, pageSize: 25 }, 
      sort = [{ createdAt: 'desc' }],
      filters = {},
      populate = {}
    } = ctx.query;

    const finalFilters = {
      ...filters,
      user: {
        id: user.id
      },
      deletedAt: {
        $null: true
      }
    };

    // Parse and validate pagination parameters
    const currentPage = Math.max(1, parseInt(pagination.page) || 1);
    const pageSize = Math.max(1, Math.min(100, parseInt(pagination.pageSize) || 25)); // Max 100 per page

    // Build populate object - merge custom populate with defaults
    const defaultPopulate = {
      user: true,
      payment: true,
      order_items: {
        populate: ['attendee', 'subscription', 'donation_campaign']
      }
    };

    // Parse sort parameter - handles multiple formats
    const finalPopulate = {
      ...defaultPopulate,
      ...populate
    };

    // Fetch orders with pagination
    const orders = await strapi.documents('api::order.order').findMany({
      filters: finalFilters,
      populate: finalPopulate,
      sort: sort,
      pagination: {
        page: currentPage,
        pageSize: pageSize
      }
    });

    // Get total count for pagination metadata
    const totalOrders = await strapi.documents('api::order.order').count({
      filters: finalFilters
    });


    const totalPages = Math.ceil(totalOrders / pageSize);

    strapi.log.info('✓ Orders fetched successfully:', {
      user: user.documentId,
      ordersCount: orders.length,
      totalOrders,
      currentPage,
      totalPages
    });

    return {
      data: orders,
      meta: {
        pagination: {
          page: currentPage,
          pageSize: pageSize,
          pageCount: totalPages,
          total: totalOrders
        }
      }
    };

  } catch (error) {
    strapi.log.error('❌ Error in getMyOrders function:', {
      message: error.message,
      stack: error.stack
    });
    return ctx.internalServerError('An error occurred while fetching orders');
  }
}

module.exports = getMyOrders;

