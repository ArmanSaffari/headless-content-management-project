const getJLiveEvent = require('./getJLiveEvent');

/**
 * Get event from JLive API by ID
 * @param {Object} ctx - Strapi context
 * @param {Object} strapi - Strapi instance
 * @returns {Object} - Returns the JLive event data
 */

async function getJLiveEventById(ctx, strapi) {
  try {
    console.log('=== GET JLIVE EVENT BY ID - START ===');
    
    // Get event ID from route parameters
    const { id } = ctx.params;

    if (!id) {
      console.error('[ERROR] No event ID provided in route parameters');
      return ctx.badRequest('Event ID is required');
    }

    // Get optional query parameters
    const orgId = ctx.query.orgId || process.env.JLIVE_DEFAULT_ORG_ID || 121;
    const locale = ctx.query.locale || 'en';

    console.log('[PARAMS] Event ID:', id);
    console.log('[PARAMS] Org ID:', orgId);
    console.log('[PARAMS] Locale:', locale);

    // Fetch event from JLive API
    const eventData = await getJLiveEvent({
      jlive_id: id,
      organization_id: orgId,
      lang: locale
    });

    if (!eventData) {
      console.log('[NOT FOUND] Event not found in JLive API:', id);
      return ctx.notFound('Event not found in JLive API');
    }

    console.log('[SUCCESS] Event fetched successfully from JLive');
    console.log('=== GET JLIVE EVENT BY ID - COMPLETE ===');

    ctx.send({
      success: true,
      data: eventData
    });

  } catch (error) {
    console.error('❌ ERROR in getJLiveEventById:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    strapi.log.error('Error in getJLiveEventById:', error);
    ctx.throw(500, `Failed to fetch JLive event: ${error.message}`);
  }
}

module.exports = getJLiveEventById;

