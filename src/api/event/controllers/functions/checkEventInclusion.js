/**
 * Check if an event is included in a subscription type's rules
 * @param {Object} event - The event object with categories and series populated
 * @param {Object} subscriptionType - The subscription type object with rules
 * @param {string} locale - The locale for the event (default: 'en')
 * @returns {boolean} - Returns true if event is included, false otherwise
 */

async function checkEventInclusion({ event, subscriptionType, locale = 'en' }) {
    try {
        // (1) if subscritptionType allow all events, return true
        if (subscriptionType.all_events_allowed) {
            return true;
        }

        // (2) if subscritptionType does not have rules, return false
        if (!subscriptionType?.rules || subscriptionType.rules.length === 0) {
            return false;
        }

        // (3) check for include and exclude rules
        for (const rule of subscriptionType.rules) {
            if (rule.ruleType === 'include') {
                if (rule.targetType === 'event') {
                    if (rule?.events?.length > 0) { 
                        for (const includedEvent of rule.events) {
                            if (includedEvent.documentId === event.documentId) {
                                return true;
                            }
                        }
                    }
                } else if (rule.targetType === 'category') {
                    if (rule?.event_categories?.length > 0 && event?.categories?.length > 0) { 
                        for (const includedCategory of rule.event_categories) {
                            // Check if this category is in the event's categories
                            const isCategoryIncluded = event.categories.some(
                                eventCategory => eventCategory.documentId === includedCategory.documentId
                            );
                            if (isCategoryIncluded) {
                                return true;
                            }
                        }
                    }
                } else if (rule.targetType === 'series') {
                    if (rule?.event_series?.length > 0 && event?.series?.length > 0) { 
                        for (const includedSeries of rule.event_series) {
                            // Check if this series is in the event's series
                            const isSeriesIncluded = event.series.some(
                                eventSeries => eventSeries.documentId === includedSeries.documentId
                            );
                            if (isSeriesIncluded) {
                                return true;
                            }
                        }
                    }
                }
            } else if (rule.ruleType === 'exclude') {
                if (rule.targetType === 'event') {
                    if (rule?.events?.length > 0) { 
                        for (const excludedEvent of rule.events) {
                            if (excludedEvent.documentId === event.documentId) {
                                return false;
                            }
                        }
                    }
                } else if (rule.targetType === 'category') {
                    if (rule?.event_categories?.length > 0 && event?.categories?.length > 0) { 
                        for (const excludedCategory of rule.event_categories) {
                            // Check if this category is in the event's categories
                            const isCategoryExcluded = event.categories.some(
                                eventCategory => eventCategory.documentId === excludedCategory.documentId
                            );
                            if (isCategoryExcluded) {
                                return false;
                            }
                        }
                    }
                } else if (rule.targetType === 'series') {
                    if (rule?.event_series?.length > 0 && event?.series?.length > 0) { 
                        for (const excludedSeries of rule.event_series) {
                            // Check if this series is in the event's series
                            const isSeriesExcluded = event.series.some(
                                eventSeries => eventSeries.documentId === excludedSeries.documentId
                            );
                            if (isSeriesExcluded) {
                                return false;
                            }
                        }
                    }
                }
            }
        }
        
        // (4) If no include rules matched, event is not included
        return false;

    } catch (error) {
        console.error('[checkEventInclusion] Error:', error);
        return false;
    }
}

module.exports = checkEventInclusion;

