const getJLiveEvent = require('./getJLiveEvent');

async function getEventByExternalId(ctx, strapi) {
    try {
        const { id: externalId } = ctx.params;
        const { locale, filters = {}, populate = {} } = ctx.query;

        if (!externalId) {
            return ctx.badRequest("External ID is required");
        }

        console.log('[GET EVENT BY EXTERNAL ID] Fetching event with external_id:', externalId);

        // Build query filters
        const eventFilters = {
            external_id: {
                $eq: externalId
            },
            ...filters
        };

        // Build populate object with sessions, categories, and series
        const defaultPopulate = {
            event_sessions: {
                populate: '*'
            },
            categories: {
                populate: '*'
            },
            series: {
                populate: 'file'
            },
            file: {
                populate: '*'
            },
            ...populate
        };

        // Find the event
        const events = await strapi.documents('api::event.event').findMany({
            filters: eventFilters,
            populate: defaultPopulate,
            locale: locale
        });

        if (!events || events.length === 0) {
            return ctx.notFound(`Event with external_id ${externalId} not found`);
        }

        const event = events[0];

        console.log('[GET EVENT BY EXTERNAL ID] Event found:', {
            id: event.id,
            documentId: event.documentId,
            title: event.title,
            external_id: event.external_id,
            sessions_count: event.event_sessions?.length || 0
        });

        // Fetch jliveData if external_id exists
        let jliveData = null;
        if (event.external_id) {
            try {
                console.log('[GET EVENT BY EXTERNAL ID] Fetching JLive data for external_id:', event.external_id);
                
                const orgId = ctx.query.orgId || process.env.JLIVE_DEFAULT_ORG_ID || 121;
                
                jliveData = await getJLiveEvent({
                    jlive_id: event.external_id,
                    organization_id: orgId,
                    lang: locale || 'en'
                });

                if (jliveData) {
                    console.log('[GET EVENT BY EXTERNAL ID] JLive data fetched successfully');
                } else {
                    console.warn('[GET EVENT BY EXTERNAL ID] JLive data not found for external_id:', event.external_id);
                }
            } catch (jliveError) {
                console.error('[GET EVENT BY EXTERNAL ID] Error fetching JLive data:', jliveError.message);
                // Continue without jliveData if it fails
            }
        }

        // Prepare response
        const response = {
            ...event,
            jliveData: jliveData
        };

        console.log('[GET EVENT BY EXTERNAL ID] Sending response');

        ctx.send({
            data: response,
            meta: {}
        });

    } catch (error) {
        console.error('❌ ERROR in getEventByExternalId:', {
            message: error.message,
            stack: error.stack,
            name: error.name
        });
        strapi.log.error('Error in getEventByExternalId:', error);
        ctx.throw(500, `Failed to fetch event: ${error.message}`);
    }
}

module.exports = getEventByExternalId;

