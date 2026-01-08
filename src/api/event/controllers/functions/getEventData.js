const getJLiveEvent = require('./getJLiveEvent');
const getActivePackages = require('./getActivePackages');
const checkEventInclusion = require('./checkEventInclusion');
const getUserPackages = require('./getUserPackages');

async function getEventData(ctx, strapi) {
  try {
    
    // Check if user token is sent and log user document-id
    const user = ctx.state?.user || null;
    
    // Get documentId from route parameters
    const { docId } = ctx.params;

    if (!docId) {
      return ctx.badRequest('Document ID is required');
    }

    const requestedLocale = ctx.query.locale || 'en';

    // (1) Find the event by documentId using Strapi documents API
    const event = await strapi.documents('api::event.event').findOne({
        documentId: docId,
        locale: requestedLocale,
        populate: ["file", "categories", "series", "event_sessions", "ticket_type"],
    });

    if (!event) {
      console.log('[NOT FOUND] Event not found or not published:', docId);
      return ctx.notFound('Event not found or not published');
    }

    // (2) Get the event data from JLive API
    let jliveEvent = null;
    if (event?.external_source.toLowerCase() === 'jlive') {
        jliveEvent = await getJLiveEvent({
            jlive_id: event?.external_id,
            organization_id: event?.external_org_id || 121,
            lang: requestedLocale
        });
    }
    
    let validPackages = [];
    let maxPercentageDiscount = 0;
        // (3) get active packages
        const activePackages = await getActivePackages({ event_document_id: event.documentId, locale: requestedLocale });

        if (activePackages) {
        // (3) Check if the event is included in any of the active packages
        for (const package of activePackages) {
            const isIncluded = await checkEventInclusion({ event, subscriptionType: package, locale: requestedLocale });
            if (isIncluded) {
                validPackages.push(package);
                if (package.type === 'discount-percentage') {
                    maxPercentageDiscount = Math.max(maxPercentageDiscount, package.discount_percentage);
                }
            }
        }
    }

    if (user) {
        const userPackages = await getUserPackages({ user, locale: requestedLocale });
        console.log('[USER PACKAGES] User packages:', userPackages);
    }

    ctx.send({
      data: {
            ...event,
            package_included: validPackages?.length > 0 ? true : false,
            max_percentage_discount: maxPercentageDiscount,
            package_text: "Save Up to " + maxPercentageDiscount + "% by JPL Pass",
        },
        jliveEvent: jliveEvent || null,
        validPackages: validPackages,
        user: user || null
    });

    
    console.log('=== GET EVENT DATA - COMPLETE ===');

  } catch (error) {
    console.error('❌ ERROR in getEventData:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    strapi.log.error('Error in getEventData:', error);
    ctx.throw(500, `Failed to fetch event data: ${error.message}`);
  }
}

module.exports = getEventData;

