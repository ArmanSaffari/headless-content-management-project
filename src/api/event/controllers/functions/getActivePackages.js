async function getActivePackages({ event_document_id, locale = 'en' }) {
    try {
        // Extract locale from event, default to 'en' if not provided

        console.log('[getValidPackages] Fetching active subscription types for locale:', locale);

        // Query all active subscription types for the given locale
        const subscriptionTypes = await strapi.documents('api::subscription-type.subscription-type').findMany({
            locale: locale,
            filters: {
                status_display: 'active',
                deletedAt: {
                    $null: true
                }
            },
            populate: ["rules", "rules.events", "rules.event_categories", "rules.event_series"],
            sort: { sort: 'asc' }
        });

        console.log('[getValidPackages] Found subscription types:', subscriptionTypes?.length || 0);

        return subscriptionTypes || [];

    } catch (error) {
        console.error('[getValidPackages] Error fetching subscription types:', error);
        return null;
    }
}

module.exports = getActivePackages;