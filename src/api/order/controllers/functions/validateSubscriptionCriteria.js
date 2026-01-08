/**
 * Subscription Criteria Validation Functions
 * 
 * This module contains validation functions for subscription criteria
 */

/**
 * Validates subscription date range considering user's timezone
 * @param {Object} subscription - The subscription object
 * @param {Object} strapi - Strapi instance
 * @returns {Object} - Validation result with success boolean and message
 */
const validateSubscriptionDateRange = async (subscription, strapi) => {
  try {
    const now = new Date();
    
    // Check if subscription has start_date and end_date
    if (!subscription.start_date || !subscription.end_date) {
      return {
        success: false,
        message: 'Subscription does not have valid start or end dates'
      };
    }

    const startDate = new Date(subscription.start_date);
    const endDate = new Date(subscription.end_date);

    // Validate that start_date is not in the future
    if (startDate > now) {
      return {
        success: false,
        message: 'Subscription has not started yet'
      };
    }

    // Validate that end_date is not in the past
    if (endDate < now) {
      return {
        success: false,
        message: 'Subscription has expired'
      };
    }

    // Validate that start_date is before end_date
    if (startDate >= endDate) {
      return {
        success: false,
        message: 'Subscription has invalid date range'
      };
    }

    return {
      success: true,
      message: 'Subscription is within valid date range'
    };

  } catch (error) {
    strapi.log.error('Error validating subscription date range:', error);
    return {
      success: false,
      message: 'Error validating subscription dates'
    };
  }
};

/**
 * Validates subscription criteria including date range and subscription rules
 * @param {Object} subscription - The subscription object
 * @param {number} eventId - The event ID to validate against
 * @param {Object} strapi - Strapi instance
 * @returns {Object} - Validation result with success boolean and message
 */
const validateSubscriptionCriteria = async (subscription, eventId, strapi) => {
  try {
    // First validate date range
    const dateValidation = await validateSubscriptionDateRange(subscription, strapi);
    if (!dateValidation.success) {
      return dateValidation;
    }

    // Get subscription type with rules
    const subscriptionType = subscription.subscription_type;
    if (!subscriptionType) {
      return {
        success: false,
        message: 'Subscription type not found'
      };
    }

    // Get event with categories and series
    const event = await strapi.entityService.findOne('api::event.event', eventId, {
      populate: ['categories', 'series']
    });

    if (!event) {
      return {
        success: false,
        message: 'Event not found'
      };
    }

    // Get subscription rules
    const rules = subscriptionType.rules || [];
    
    // Check if all_events_allowed is true
    if (subscriptionType.all_events_allowed) {
      // If all events allowed, skip include rules but check exclude rules
      const excludeValidation = await validateExcludeRules(rules, event, strapi);
      if (!excludeValidation.success) {
        return excludeValidation;
      }
    } else {
      // If not all events allowed, check include rules first
      const includeValidation = await validateIncludeRules(rules, event, strapi);
      if (!includeValidation.success) {
        return includeValidation;
      }

      // Then check exclude rules
      const excludeValidation = await validateExcludeRules(rules, event, strapi);
      if (!excludeValidation.success) {
        return excludeValidation;
      }
    }

    return {
      success: true,
      message: 'All subscription criteria validated successfully'
    };

  } catch (error) {
    strapi.log.error('Error validating subscription criteria:', error);
    return {
      success: false,
      message: 'Error validating subscription criteria'
    };
  }
};

/**
 * Validates include rules for subscription
 * @param {Array} rules - Array of subscription rules
 * @param {Object} event - Event object with categories and series
 * @param {Object} strapi - Strapi instance
 * @returns {Object} - Validation result
 */
const validateIncludeRules = async (rules, event, strapi) => {
  const includeRules = rules.filter(rule => rule.ruleType === 'include');
  
  if (includeRules.length === 0) {
    return {
      success: false,
      message: 'No include rules found for subscription type'
    };
  }

  let isIncluded = false;

  for (const rule of includeRules) {
    switch (rule.targetType) {
      case 'event':
        if (rule.events && rule.events.some(eventRule => eventRule.id === event.id)) {
          isIncluded = true;
        }
        break;
      
      case 'category':
        if (rule.event_categories && event.categories) {
          const eventCategoryIds = event.categories.map(cat => cat.id);
          const ruleCategoryIds = rule.event_categories.map(cat => cat.id);
          if (ruleCategoryIds.some(catId => eventCategoryIds.includes(catId))) {
            isIncluded = true;
          }
        }
        break;
      
      case 'series':
        if (rule.event_series && event.series) {
          const eventSeriesIds = event.series.map(serie => serie.id);
          const ruleSeriesIds = rule.event_series.map(serie => serie.id);
          if (ruleSeriesIds.some(serieId => eventSeriesIds.includes(serieId))) {
            isIncluded = true;
          }
        }
        break;
    }
    
    if (isIncluded) break;
  }

  if (!isIncluded) {
    return {
      success: false,
      message: 'Event is not included in subscription rules'
    };
  }

  return {
    success: true,
    message: 'Event passes include rules validation'
  };
};

/**
 * Validates exclude rules for subscription
 * @param {Array} rules - Array of subscription rules
 * @param {Object} event - Event object with categories and series
 * @param {Object} strapi - Strapi instance
 * @returns {Object} - Validation result
 */
const validateExcludeRules = async (rules, event, strapi) => {
  const excludeRules = rules.filter(rule => rule.ruleType === 'exclude');
  
  for (const rule of excludeRules) {
    switch (rule.targetType) {
      case 'event':
        if (rule.events && rule.events.some(eventRule => eventRule.id === event.id)) {
          return {
            success: false,
            message: 'Event is excluded by subscription rules'
          };
        }
        break;
      
      case 'category':
        if (rule.event_categories && event.categories) {
          const eventCategoryIds = event.categories.map(cat => cat.id);
          const ruleCategoryIds = rule.event_categories.map(cat => cat.id);
          if (ruleCategoryIds.some(catId => eventCategoryIds.includes(catId))) {
            return {
              success: false,
              message: 'Event category is excluded by subscription rules'
            };
          }
        }
        break;
      
      case 'series':
        if (rule.event_series && event.series) {
          const eventSeriesIds = event.series.map(serie => serie.id);
          const ruleSeriesIds = rule.event_series.map(serie => serie.id);
          if (ruleSeriesIds.some(serieId => eventSeriesIds.includes(serieId))) {
            return {
              success: false,
              message: 'Event series is excluded by subscription rules'
            };
          }
        }
        break;
    }
  }

  return {
    success: true,
    message: 'Event passes exclude rules validation'
  };
};

module.exports = {
  validateSubscriptionCriteria,
  validateSubscriptionDateRange
};
