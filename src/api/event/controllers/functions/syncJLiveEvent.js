const getJLiveEvent = require('./getJLiveEvent');

/**
 * Map JLive event data to Strapi event structure for updates
 * @param {Object} jliveEvent - JLive event data
 * @param {string} siteSection - Site section (library, archives, or nbcl)
 * @returns {Object} - Mapped event data for Strapi
 */
function mapJLiveToStrapiEventUpdate(jliveEvent, siteSection) {
  if (!jliveEvent) return null;

  return {
    title: jliveEvent.name || jliveEvent.title || 'Untitled Event',
    additional_data: jliveEvent,
    start_at: jliveEvent.start_at || jliveEvent.start_date,
    end_at: jliveEvent.end_at || jliveEvent.end_date,
    is_free: jliveEvent.is_free || false,
    status_display: jliveEvent.status || 'live',
    base_price: jliveEvent.price || jliveEvent.base_price || null,
    siteSection: siteSection
  };
}

/**
 * Delete existing sessions for an event
 * @param {Object} strapi - Strapi instance
 * @param {number} eventId - Event ID
 */
async function deleteEventSessions(strapi, eventId) {
  try {
    const existingSessions = await strapi.documents('api::event-session.event-session').findMany({
      filters: {
        event: {
          id: eventId
        }
      }
    });

    for (const session of existingSessions || []) {
      await strapi.documents('api::event-session.event-session').delete({
        documentId: session.documentId
      });
    }
  } catch (error) {
    strapi.log.error('Failed to delete sessions:', error);
  }
}

/**
 * Create event sessions from JLive session data
 * @param {Object} strapi - Strapi instance
 * @param {number} eventId - Event ID
 * @param {Array} jliveSessions - JLive sessions array
 * @returns {Array} - Created session IDs
 */
async function createEventSessions(strapi, eventId, jliveSessions) {
  if (!jliveSessions || !Array.isArray(jliveSessions) || jliveSessions.length === 0) {
    return [];
  }

  const createdSessions = [];
  
  for (const session of jliveSessions) {
    try {
      const sessionData = {
        start_at: session.start_at || session.start_date,
        end_at: session.end_at || session.end_date,
        event: eventId
      };

      const createdSession = await strapi.documents('api::event-session.event-session').create({
        data: sessionData
      });

      createdSessions.push(createdSession.id);
    } catch (error) {
      strapi.log.error('Failed to create session:', error);
    }
  }

  return createdSessions;
}

/**
 * Find or create event categories from JLive data
 * @param {Object} strapi - Strapi instance
 * @param {Array} jliveCategories - Array of category data from JLive
 * @param {string} locale - Locale for category (en or fr-CA)
 * @param {string} siteSection - Site section filter
 * @returns {Array} - Array of category documentIds
 */
async function findOrCreateCategories(strapi, jliveCategories, locale = 'en', siteSection = 'library') {
  if (!jliveCategories || !Array.isArray(jliveCategories) || jliveCategories.length === 0) {
    return [];
  }

  const categoryDocumentIds = [];

  for (const category of jliveCategories) {
    try {
      const categoryName = category.name || category.title;
      const jliveCategoryId = category.id?.toString();

      if (!categoryName && !jliveCategoryId) continue;

      let categoryDocumentId = null;

      // Try to find by externalId
      if (jliveCategoryId) {
        const categoriesByExternalId = await strapi.documents('api::event-category.event-category').findMany({
          filters: { externalId: jliveCategoryId, siteSection: siteSection },
          locale: 'en'
        });

        if (categoriesByExternalId && categoriesByExternalId.length > 0) {
          categoryDocumentId = categoriesByExternalId[0].documentId;
          
          // Check if locale exists
          const categoryInLocale = await strapi.documents('api::event-category.event-category').findOne({
            documentId: categoryDocumentId,
            locale: locale
          }).catch(() => null);

          // Add locale if missing
          if (!categoryInLocale) {
            await strapi.documents('api::event-category.event-category').update({
              documentId: categoryDocumentId,
              locale: locale,
              data: { title: categoryName }
            });
          }
        }
      }

      // Fallback: find by name
      if (!categoryDocumentId && categoryName) {
        const categoriesByName = await strapi.documents('api::event-category.event-category').findMany({
          filters: { title: categoryName, siteSection: siteSection },
          locale: locale
        });

        if (categoriesByName && categoriesByName.length > 0) {
          categoryDocumentId = categoriesByName[0].documentId;
        }
      }

      // Create if not found
      if (!categoryDocumentId && categoryName) {
        const newCategory = await strapi.documents('api::event-category.event-category').create({
          data: { title: categoryName, externalId: jliveCategoryId || null, siteSection: siteSection },
          locale: locale
        });
        categoryDocumentId = newCategory.documentId;
      }

      if (categoryDocumentId) {
        categoryDocumentIds.push(categoryDocumentId);
      }

    } catch (error) {
      strapi.log.error('Failed to process category:', error.message);
    }
  }

  return categoryDocumentIds;
}

/**
 * Sync event with JLive external source
 * Updates existing event with fresh data from JLive
 * @param {Object} ctx - Strapi context
 * @param {Object} strapi - Strapi instance
 * @returns {Object} - Returns the updated event data
 */
async function syncJLiveEvent(ctx, strapi) {
  try {
    const payload = ctx.request.body;

    if (!payload || Object.keys(payload).length === 0) {
      return ctx.badRequest('Event data is required');
    }

    if (!payload.data) {
      return ctx.badRequest('Invalid payload structure - data field is required');
    }

    const externalId = payload.data.external_id;
    const externalOrgId = payload.data.external_org_id || process.env.JLIVE_DEFAULT_ORG_ID || 121;
    const requestedLocale = ctx.query.locale ? [ ctx.query.locale ] : [ 'en', 'fr-CA' ];
    const siteSection = payload.data.site_section || 'library';
    const validSiteSections = ['library', 'archives', 'nbcl'];
    
    if (!validSiteSections.includes(siteSection)) {
      return ctx.badRequest(
        `Invalid siteSection: "${siteSection}". Must be one of: ${validSiteSections.join(', ')}`
      );
    }

    if (!externalId) {
      return ctx.badRequest('external_id is required in payload data');
    }

    // Check if event exists in Strapi with matching siteSection
    const [existingEventsEN, existingEventsFR] = await Promise.all([
      strapi.documents('api::event.event').findMany({
        filters: { 
          external_id: externalId,
          siteSection: siteSection 
        },
        locale: 'en'
      }),
      strapi.documents('api::event.event').findMany({
        filters: { 
          external_id: externalId,
          siteSection: siteSection 
        },
        locale: 'fr-CA'
      })
    ]);

    const allExistingEvents = [
      ...(existingEventsEN || []),
      ...(existingEventsFR || [])
    ];

    // If not found with siteSection, check if it exists in other siteSections
    if (allExistingEvents.length === 0) {
      const [eventsInOtherSectionsEN, eventsInOtherSectionsFR] = await Promise.all([
        strapi.documents('api::event.event').findMany({
          filters: { external_id: externalId },
          locale: 'en'
        }),
        strapi.documents('api::event.event').findMany({
          filters: { external_id: externalId },
          locale: 'fr-CA'
        })
      ]);

      const eventsInOtherSections = [
        ...(eventsInOtherSectionsEN || []),
        ...(eventsInOtherSectionsFR || [])
      ];

      if (eventsInOtherSections.length > 0) {
        const actualSiteSection = eventsInOtherSections[0].siteSection;
        return ctx.badRequest(
          `Event with external_id ${externalId} exists in siteSection "${actualSiteSection}", not "${siteSection}"`
        );
      }

      return ctx.notFound(`Event with external_id ${externalId} not found in database. Use POST /events/jlive to create it first.`);
    }

    // Fetch fresh data from JLive
    const jlivePromises = [];
    const localeMap = {};

    for (const locale of requestedLocale) {
      const lang = locale === 'fr-CA' ? 'fr' : locale;
      localeMap[locale] = jlivePromises.length;
      jlivePromises.push(
        getJLiveEvent({
          jlive_id: externalId,
          organization_id: externalOrgId,
          lang: lang
        })
      );
    }

    const jliveResults = await Promise.all(jlivePromises);

    // Validate and map results
    const jliveData = {};
    let hasData = false;
    for (const locale of requestedLocale) {
      const index = localeMap[locale];
      const result = jliveResults[index];
      
      if (result) {
        const resultId = result.id?.toString();
        const resultOrgId = result.organization_id || result.organization?.id;
        
        if (resultId && resultId !== externalId) {
          jliveData[locale] = null;
          continue;
        }
        
        if (resultOrgId && resultOrgId.toString() !== externalOrgId.toString()) {
          jliveData[locale] = null;
          continue;
        }
        
        jliveData[locale] = result;
        hasData = true;
      } else {
        jliveData[locale] = null;
      }
    }

    if (!hasData) {
      return ctx.notFound(`Event with external_id ${externalId} not found in JLive API`);
    }

    // Update events with JLive data
    const existingDocumentId = allExistingEvents[0].documentId;
    const updatedLocales = [];

    for (const locale of requestedLocale) {
      if (jliveData[locale]) {
        const eventData = mapJLiveToStrapiEventUpdate(jliveData[locale], siteSection);
        
        // Find or create categories
        const categoryIds = await findOrCreateCategories(
          strapi,
          jliveData[locale].categories || jliveData[locale].event_categories || [],
          locale,
          siteSection
        );
        
        if (categoryIds.length > 0) {
          eventData.categories = categoryIds;
        }

        // Check if this locale exists
        const existingLocale = await strapi.documents('api::event.event').findOne({
          documentId: existingDocumentId,
          locale: locale
        }        ).catch(() => null);

        if (existingLocale) {
          // Delete old sessions
          await deleteEventSessions(strapi, existingLocale.id);
          
          // Update event
          const updatedEvent = await strapi.documents('api::event.event').update({
            documentId: existingDocumentId,
            locale: locale,
            data: eventData
          });

          // Create new sessions
          const jliveEventData = jliveData[locale];
          if (jliveEventData.sessions || jliveEventData.event_sessions) {
            const sessions = jliveEventData.sessions || jliveEventData.event_sessions;
            await createEventSessions(strapi, updatedEvent.id, sessions);
          }

          updatedLocales.push(locale);
        }
      }
    }

    // Fetch the updated event with populated fields for each locale
    const populatedEvents = {};
    
    for (const locale of updatedLocales) {
      try {
        const populatedEvent = await strapi.documents('api::event.event').findOne({
          documentId: existingDocumentId,
          locale: locale,
          populate: ['event_sessions', 'categories', 'series']
        });
        
        if (populatedEvent) {
          populatedEvents[locale] = populatedEvent;
        }
      } catch (error) {
        strapi.log.error(`Failed to fetch populated event for ${locale}:`, error);
      }
    }

    ctx.send({
      success: true,
      message: `Event synced successfully for locale(s): ${updatedLocales.join(', ')}`,
      updates: {
        documentId: existingDocumentId,
        locales: updatedLocales
      },
      data: populatedEvents,
      jliveData: jliveData
    });

  } catch (error) {
    strapi.log.error('Error in syncJLiveEvent:', error);
    ctx.throw(500, `Failed to sync JLive event: ${error.message}`);
  }
}

module.exports = syncJLiveEvent;

