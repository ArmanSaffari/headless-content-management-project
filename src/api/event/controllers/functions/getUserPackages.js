/**
 * Get valid subscription packages for a user
 * @param {number|string} user - The user object
 * @param {string} locale - The locale for subscription types (default: 'en')
 * @returns {Array} - Returns array of valid subscriptions with populated subscription types
 */

async function getUserPackages({ user, locale = 'en' }) {
    try {
        if (!user || !user.documentId || !user.id) {
            console.error('[getUserPackages] User ID is required');
            return [];
        }

        // Step 1: Find all confirmed orders for the user
        const orders = await strapi.documents('api::order.order').findMany({
            filters: {
                user: {
                    id: user.id
                },
                orderStatus: 'confirmed',
                deletedAt: {
                    $null: true
                }
            },
            populate: {
                order_items: {
                    filters: {
                        itemType: 'subscription',
                        deletedAt: {
                            $null: true
                        }
                    },
                    populate: {
                        subscription: {
                            populate: {
                                subscription_type: {
                                    populate: ['rules', 'rules.events', 'rules.event_categories', 'rules.event_series']
                                }
                            }
                        }
                    }
                }
            }
        });

        console.log('[getUserPackages] Found orders:', orders?.length || 0);

        // Step 2: Extract and validate subscriptions from order items
        const validSubscriptions = [];
        const currentDate = new Date();

        for (const order of orders || []) {
            if (!order.order_items || order.order_items.length === 0) {
                continue;
            }

            for (const orderItem of order.order_items) {
                const subscription = orderItem.subscription;

                // Check if subscription exists and is not deleted
                if (!subscription || subscription.deletedAt) {
                    continue;
                }

                // Validate subscription based on date range if applicable
                let isValidByDate = true;
                if (subscription.start_date && subscription.end_date) {
                    const startDate = new Date(subscription.start_date);
                    const endDate = new Date(subscription.end_date);
                    isValidByDate = currentDate >= startDate && currentDate <= endDate;
                }

                // Validate remaining uses if applicable
                let isValidByUses = true;
                if (subscription.remaining_uses !== null && subscription.remaining_uses !== undefined) {
                    isValidByUses = subscription.remaining_uses > 0;
                }

                // Check if subscription type is active and not deleted
                const subscriptionType = subscription.subscription_type;
                let isSubscriptionTypeValid = false;
                if (subscriptionType && !subscriptionType.deletedAt && subscriptionType.status_display === 'active') {
                    // Check if subscription type is within its active period
                    if (subscriptionType.start_at && subscriptionType.end_at) {
                        const typeStartDate = new Date(subscriptionType.start_at);
                        const typeEndDate = new Date(subscriptionType.end_at);
                        isSubscriptionTypeValid = currentDate >= typeStartDate && currentDate <= typeEndDate;
                    } else {
                        // If no date range specified, consider it valid
                        isSubscriptionTypeValid = true;
                    }
                }

                // Add to valid subscriptions if all checks pass
                if (isValidByDate && isValidByUses && isSubscriptionTypeValid) {
                    validSubscriptions.push({
                        subscription_id: subscription.id,
                        subscription_documentId: subscription.documentId,
                        start_date: subscription.start_date,
                        end_date: subscription.end_date,
                        remaining_uses: subscription.remaining_uses,
                        subscription_type: subscriptionType,
                        order_id: order.id,
                        order_documentId: order.documentId
                    });
                }
            }
        }

        console.log('[getUserPackages] Found valid subscriptions:', validSubscriptions.length);

        return validSubscriptions;

    } catch (error) {
        console.error('[getUserPackages] Error fetching user packages:', error);
        return [];
    }
}

module.exports = getUserPackages;
