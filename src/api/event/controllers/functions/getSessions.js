async function getSessions(ctx, strapi) {
  try {
    console.log('=== GET SESSIONS - START ===');
    
    // Parse query parameters with default locale
    const { 
      filters = {}, 
      sort = [], 
      populate = {}, 
      pagination = { page: 1, pageSize: 25 },
      locale = 'en', // Default to 'en'
      status = 'published',
      view // Optional: 'calendar' for special calendar view handling
    } = ctx.query;

    console.log('[QUERY] Received query parameters:', {
      filters,
      sort,
      populate,
      pagination,
      locale,
      status,
      view
    });

    // Separate session filters from event filters
    const sessionFilters = {};
    const eventFilters = {};
    
    // Extract session-specific filters (start_at, end_at)
    if (filters.start_at) {
      sessionFilters.start_at = filters.start_at;
    }
    if (filters.end_at) {
      sessionFilters.end_at = filters.end_at;
    }
    
    // All other filters go to event filters
    Object.keys(filters).forEach(key => {
      if (!['start_at', 'end_at'].includes(key)) {
        eventFilters[key] = filters[key];
      }
    });

    console.log('[FILTERS] Separated filters:', {
      sessionFilters,
      eventFilters,
      locale
    });

    // Build query to fetch sessions directly with event populated
    // Note: Events are multilingual but sessions are not
    const queryParams = {
      filters: sessionFilters,
      sort: sort.length > 0 ? sort : ['start_at:asc'],
      populate: {
        event: {
          populate: '*', // Get full event data
          filters: {
            ...eventFilters,
            locale // Apply locale filter to events
          }
        },
        ...populate
      },
      pagination,
      status // Apply status to sessions
    };

    console.log('[QUERY PARAMS] Built session query params:', JSON.stringify(queryParams, null, 2));

    // Query sessions directly - this is ONE database query with joins
    console.log('[FETCH] Fetching sessions with events...');
    const result = await strapi.documents('api::event-session.event-session').findMany(queryParams);
    
    console.log('[FETCH] ✓ Sessions fetched:', result.length);

    // Transform sessions to include full event data
    console.log('[TRANSFORM] Transforming sessions...');
    const isCalendarView = view === 'calendar';
    console.log('[TRANSFORM] Calendar view mode:', isCalendarView);

    let sessions = [];
    const processedEvents = new Set(); // Track events we've already added in calendar view

    for (let index = 0; index < result.length; index++) {
      const session = result[index];
      const event = session.event;
      
      if (!event) {
        console.warn(`[TRANSFORM] Session ${index + 1} without event:`, session.id);
        continue;
      }

      console.log(`[TRANSFORM] Processing session ${index + 1}/${result.length}:`, {
        sessionId: session.id,
        sessionDocumentId: session.documentId,
        eventId: event.id,
        eventTitle: event.title,
        eventDocumentId: event.documentId,
        show_continues_in_calendar: event.show_continues_in_calendar,
        start_at: session.start_at,
        end_at: session.end_at
      });

      // Calendar view logic: if event should show as continuous, return one entry per event
      if (isCalendarView && event.show_continues_in_calendar === true) {
        // Skip if we've already added this event
        if (processedEvents.has(event.documentId)) {
          console.log(`  [CALENDAR] Skipping session - event already added:`, event.documentId);
          continue;
        }

        console.log(`  [CALENDAR] Adding event as continuous (not individual session):`, event.documentId);
        processedEvents.add(event.documentId);

        // Return event with its own start_at and end_at (not session timing)
        sessions.push({
          ...event, // All event data with event's own start_at/end_at
          event_sessions: undefined, // Remove to avoid confusion
          originalEvent: {
            id: event.id,
            documentId: event.documentId,
            title: event.title,
            slug: event.slug
          },
          locale: event.locale || locale, // Preserve locale info
          _viewMode: 'continuous' // Indicator for frontend
        });
      } else {
        // Normal mode or calendar view with show_continues_in_calendar=false
        // Return session with its specific timing
        console.log(`  [SESSION] Adding individual session`);
        sessions.push({
          ...event, // All event data
            id: session.id,
            documentId: session.documentId,
            start_at: session.start_at, // Override with session timing
          end_at: session.end_at, // Override with session timing
            createdAt: session.createdAt,
            updatedAt: session.updatedAt,
          event_sessions: undefined, // Remove to avoid confusion
            originalEvent: {
              id: event.id,
              documentId: event.documentId,
              title: event.title,
              slug: event.slug
          },
          locale: event.locale || locale, // Preserve locale info
          _viewMode: 'session' // Indicator for frontend
        });
      }
    }

    console.log('[TRANSFORM] ✓ Sessions transformed:', sessions.length);
    console.log('[TRANSFORM] Calendar view processed events:', processedEvents.size);

    // Response with pagination metadata
    console.log('[RESPONSE] Sending response with', sessions.length, 'sessions');
    ctx.send({
      data: sessions,
      meta: {
        pagination: {
          page: parseInt(pagination.page) || 1,
          pageSize: parseInt(pagination.pageSize) || 25,
          pageCount: Math.ceil(sessions.length / (parseInt(pagination.pageSize) || 25)),
          total: sessions.length
        }
      }
    });
    
    console.log('=== GET SESSIONS - COMPLETE ===');

  } catch (error) {
    console.error('❌ ERROR in getSessions:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    strapi.log.error('Error in getSessions:', error);
    ctx.throw(500, `Failed to fetch sessions: ${error.message}`);
  }
}

module.exports = getSessions;
