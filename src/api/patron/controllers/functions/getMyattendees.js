/**
 * Get My Attendees Function
 * 
 * This function fetches all attendees for the authenticated user
 * with populated event and other related data.
 * Supports pagination and sorting like standard Strapi endpoints.
 */

async function getMyAttendees(ctx, strapi) {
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
      order: {
        user: {
          id: user.id
        }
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
      event: {
        populate: ['file', 'event_sessions']
      },
      ticket_type: true,
      order: true,
      subscription: true,
      order_item: true,
      user: true
    };

    const finalPopulate = {
      ...defaultPopulate,
      ...populate
    };

    // Fetch attendees with pagination
    const attendees = await strapi.documents('api::attendee.attendee').findMany({
      filters: finalFilters,
      populate: finalPopulate,
      sort: sort,
      pagination: {
        page: currentPage,
        pageSize: pageSize
      }
    });

    // Get total count for pagination metadata
    const totalAttendees = await strapi.documents('api::attendee.attendee').count({
      filters: finalFilters
    });

    const totalPages = Math.ceil(totalAttendees / pageSize);

    strapi.log.info('✓ Attendees fetched successfully:', {
      user: user.documentId,
      attendeesCount: attendees.length,
      totalAttendees,
      currentPage,
      totalPages
    });

    return {
      data: attendees,
      meta: {
        pagination: {
          page: currentPage,
          pageSize: pageSize,
          pageCount: totalPages,
          total: totalAttendees
        }
      }
    };

  } catch (error) {
    strapi.log.error('❌ Error in getMyAttendees function:', {
      message: error.message,
      stack: error.stack
    });
    return ctx.internalServerError('An error occurred while fetching attendees');
  }
}

module.exports = getMyAttendees;

