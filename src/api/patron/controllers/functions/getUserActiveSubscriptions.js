/**
 * Get User Active Subscriptions Function
 * 
 * This function fetches active subscriptions for a user based on their documentId.
 * It filters subscriptions by confirmed orders and validates them against date ranges.
 * 
 * @param {Object} params - Function parameters
 * @param {string} params.user_documentId - The documentId of the user
 * @param {Object} strapi - The Strapi instance
 * @returns {Array} Array of active subscriptions
 */

async function getUserActiveSubscriptions({ user_documentId }, strapi) {
  try {
    // Fetch subscriptions where user is this person and order is confirmed
    const subscriptions = await strapi.documents('api::subscription.subscription').findMany({
      filters: {
        user: {
          documentId: user_documentId
        },
        order: {
          orderStatus: 'confirmed'
        }
      },
      fields: ['id', 'documentId', 'start_date', 'end_date'],
      populate: {
        subscription_type: {
          fields: ['id', 'documentId', 'name', 'validity_period_value', 'validity_period_type', 'event_limit', 'ticket_limit_per_event']
        }
      }
    });

    // Filter and add status to subscriptions based on date range
    const currentDate = new Date();
    const activeSubscriptions = subscriptions
      .map(subscription => {
        const startDate = subscription.start_date ? new Date(subscription.start_date) : null;
        const endDate = subscription.end_date ? new Date(subscription.end_date) : null;
        
        let status = 'active';
        let isValid = true;

        // Check if current date is before start date
        if (startDate && currentDate < startDate) {
          status = 'expired';
          isValid = false;
        }
        
        // Check if current date is after end date
        if (endDate && currentDate > endDate) {
          status = 'expired';
          isValid = false;
        }

        // Return subscription with status, but mark as invalid if outside range
        return {
          ...subscription,
          status,
          isValid
        };
      })
      .filter(subscription => subscription.isValid) // Filter out expired subscriptions
      .map(({ isValid, ...subscription }) => subscription); // Remove isValid flag from final result

    return activeSubscriptions;

  } catch (error) {
    strapi.log.error('Error in getUserActiveSubscriptions function:', error);
    throw error;
  }
}

module.exports = getUserActiveSubscriptions;

