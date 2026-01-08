const getJLiveEvent = require('./getJLiveEvent');

/**
 * Map JLive event data to Strapi event structure
 * @param {Object} jliveEvent - JLive event data
 * @param {string} externalId - External event ID
 * @param {number} externalOrgId - External organization ID
 * @param {string} siteSection - Site section (library, archives, or nbcl)
 * @returns {Object} - Mapped event data for Strapi
 */
function mapJLiveToStrapiEvent(jliveEvent, externalId, externalOrgId, siteSection) {
  if (!jliveEvent) return null;

  return {
    title: jliveEvent.name || jliveEvent.title || 'Untitled Event',
    external_id: externalId,
    external_org_id: externalOrgId,
    external_source: 'jlive',
    additional_data: jliveEvent,
    start_at: jliveEvent.start_at || jliveEvent.start_date,
    end_at: jliveEvent.end_at || jliveEvent.end_date,
    is_free: jliveEvent.is_free || false,
    status_display: jliveEvent.status || 'live',
    base_price: jliveEvent.price || jliveEvent.base_price || null,
    unlimited_quantity: true,
    external_ticket_only: true,
    siteSection: siteSection
  };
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
      console.error('[ERROR] Failed to create session:', error);
    }
  }

  return createdSessions;
}

/**
 * Find or create event categories from JLive data
 * Searches by matching externalId in DB with category.id from JLive, falls back to name match
 * @param {Object} strapi - Strapi instance
 * @param {Array} jliveCategories - Array of category data from JLive (expects objects with id and name/title)
 * @param {string} locale - Locale for category (en or fr-CA)
 * @param {string} siteSection - Site section filter (library, archives, or nbcl)
 * @returns {Array} - Array of category documentIds for relations
 */
async function findOrCreateCategories(strapi, jliveCategories, locale = 'en', siteSection = 'library') {
  if (!jliveCategories || !Array.isArray(jliveCategories) || jliveCategories.length === 0) {
    return [];
  }

  const categoryDocumentIds = [];

  for (const category of jliveCategories) {
    try {
      const categoryName = category.name || category.title;
      // Match externalId in our DB with category.id from JLive
      const jliveCategoryId = category.id?.toString();

      if (!categoryName && !jliveCategoryId) {
        console.warn('[CATEGORY] Skipping category without name or id:', category);
        continue;
      }

      let categoryDocumentId = null;

      // Step 1: Try to find by externalId matching JLive category.id (non-localized field)
      if (jliveCategoryId) {
        const categoriesByExternalId = await strapi.documents('api::event-category.event-category').findMany({
          filters: {
            externalId: jliveCategoryId,
            siteSection: siteSection
          },
          locale: 'en' // Search in any locale since externalId is not localized
        });

        if (categoriesByExternalId && categoriesByExternalId.length > 0) {
          const existingCategory = categoriesByExternalId[0];
          categoryDocumentId = existingCategory.documentId;
          
          console.log(`[CATEGORY] Found existing category by externalId (${jliveCategoryId}): ${categoryName} (${categoryDocumentId})`);
          
          // Step 2: Check if this locale exists for the category
          const categoryInLocale = await strapi.documents('api::event-category.event-category').findOne({
            documentId: categoryDocumentId,
            locale: locale
          }).catch(() => null);

          // Step 3: If locale doesn't exist, create it via update
          if (!categoryInLocale) {
            console.log(`[CATEGORY] Adding ${locale} localization to category: ${categoryName}`);
            await strapi.documents('api::event-category.event-category').update({
              documentId: categoryDocumentId,
              locale: locale,
              data: {
                title: categoryName
              }
            });
            console.log(`[CATEGORY] Localization added for ${locale}`);
          }
        }
      }

      // Step 4: If not found by externalId, try to find by name in the current locale
      if (!categoryDocumentId && categoryName) {
        const categoriesByName = await strapi.documents('api::event-category.event-category').findMany({
          filters: {
            title: categoryName,
            siteSection: siteSection
          },
          locale: locale
        });

        if (categoriesByName && categoriesByName.length > 0) {
          categoryDocumentId = categoriesByName[0].documentId;
          console.log(`[CATEGORY] Found existing category by name: ${categoryName} (${categoryDocumentId})`);
        }
      }

      // Step 5: If still not found, create new category
      if (!categoryDocumentId && categoryName) {
        console.log(`[CATEGORY] Creating new category: ${categoryName} for locale: ${locale}, siteSection: ${siteSection}`);
        const newCategory = await strapi.documents('api::event-category.event-category').create({
          data: {
            title: categoryName,
            externalId: jliveCategoryId || null,
            siteSection: siteSection
          },
          locale: locale
        });

        categoryDocumentId = newCategory.documentId;
        console.log(`[CATEGORY] Created category with documentId: ${categoryDocumentId}, externalId: ${jliveCategoryId}`);
      }

      // Add to result array
      if (categoryDocumentId) {
        categoryDocumentIds.push(categoryDocumentId);
      }

    } catch (error) {
      console.error('[ERROR] Failed to process category:', error.message);
    }
  }

  return categoryDocumentIds;
}

/**
 * Add event from JLive external source
 * Receives event data in Strapi default format from external sources
 * Fetches event data from JLive in both English and French
 * @param {Object} ctx - Strapi context
 * @param {Object} strapi - Strapi instance
 * @returns {Object} - Returns the created event data with JLive data in both languages
 */

async function addJLiveEvent(ctx, strapi) {
  try {
    
    // Get the payload data
    const payload = ctx.request.body;

    if (!payload || Object.keys(payload).length === 0) {
      return ctx.badRequest('Event data is required');
    }

    // Validate required fields (basic validation for now)
    if (!payload.data) {
      return ctx.badRequest('Invalid payload structure - data field is required');
    }

    // Extract external_id and external_org_id from payload
    const externalId = payload.data.external_id;
    const externalOrgId = payload.data.external_org_id || process.env.JLIVE_DEFAULT_ORG_ID || 121;
    
    // Get optional locale from query params
    const requestedLocale = ctx.query.locale ? [ ctx.query.locale ] : [ 'en', 'fr-CA' ];

    // Get and validate siteSection (optional, defaults to "library")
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

    // Check if event already exists in Strapi for both locales
    // Search for event with matching external_id in all locales
    const [existingEventsEN, existingEventsFR] = await Promise.all([
      strapi.documents('api::event.event').findMany({
        filters: {
          external_id: externalId
        },
        locale: 'en'
      }),
      strapi.documents('api::event.event').findMany({
        filters: {
          external_id: externalId
        },
        locale: 'fr-CA'
      })
    ]);

    // Combine all existing events
    const allExistingEvents = [
      ...(existingEventsEN || []),
      ...(existingEventsFR || [])
    ];

    // Check if any of the requested locales already exist
    if (allExistingEvents.length > 0) {
      const existingLocales = allExistingEvents.map(event => event.locale);
      
      // Check if any requested locale conflicts with existing locales
      const conflictingLocales = requestedLocale.filter(locale => existingLocales.includes(locale));
      
      if (conflictingLocales.length > 0) {
        return ctx.badRequest(
          `Event with external_id ${externalId} already exists in locale(s): ${conflictingLocales.join(', ')}`
        );
      }
    }

    // No existing events found, fetch from JLive for requested locales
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

    // Map results back to locales and validate the data
    const jliveData = {};
    let hasData = false;
    for (const locale of requestedLocale) {
      const index = localeMap[locale];
      const result = jliveResults[index];
      
      // Validate that the returned event matches our request
      if (result) {
        const resultId = result.id?.toString();
        const resultOrgId = result.organization_id || result.organization?.id;
        
        // Check if ID matches
        if (resultId && resultId !== externalId) {
          console.warn(`[VALIDATION] Event ID mismatch for ${locale}: expected ${externalId}, got ${resultId}`);
          jliveData[locale] = null;
          continue;
        }
        
        // Check if organization ID matches
        if (resultOrgId && resultOrgId.toString() !== externalOrgId.toString()) {
          console.warn(`[VALIDATION] Organization ID mismatch for ${locale}: expected ${externalOrgId}, got ${resultOrgId}`);
          jliveData[locale] = null;
          continue;
        }
        
        console.log(`[VALIDATION] ✓ Event validated for ${locale}: ID=${resultId}, OrgID=${resultOrgId}`);
        jliveData[locale] = result;
        hasData = true;
      } else {
        jliveData[locale] = null;
      }
    }
    
    // Check if event was found in at least one language
    if (!hasData) {
      return ctx.notFound(`Event with external_id ${externalId} not found in JLive API`);
    }

    // Create events in Strapi based on JLive data
    let createdEvent = null;
    const createdLocales = [];

    // Step 1: Check if there are no existing events at all (create new) or if we're adding a localization
    const hasNoExistingEvents = allExistingEvents.length === 0;

    if (hasNoExistingEvents) {
      // No events exist, create new event starting with EN
      console.log('[CREATE] Creating new event from JLive data');

      // Priority: Create EN first if available, otherwise FR-CA
      const primaryLocale = jliveData['en'] ? 'en' : 'fr-CA';
      const primaryData = jliveData[primaryLocale];

      if (primaryData) {
        const eventData = mapJLiveToStrapiEvent(primaryData, externalId, externalOrgId, siteSection);
        
        // Find or create categories for primary locale
        const categoryIds = await findOrCreateCategories(
          strapi,
          primaryData.categories || primaryData.event_categories || [],
          primaryLocale,
          siteSection
        );
        
        if (categoryIds.length > 0) {
          eventData.categories = categoryIds;
          console.log(`[CATEGORIES] Adding ${categoryIds.length} categories to event`);
        }
        
        console.log(`[CREATE] Creating primary event in locale: ${primaryLocale}`);
        createdEvent = await strapi.documents('api::event.event').create({
          data: eventData,
          locale: primaryLocale
        });

        createdLocales.push(primaryLocale);
        console.log(`[SUCCESS] Event created with ID: ${createdEvent.id}, documentId: ${createdEvent.documentId}`);

        // Create sessions for primary locale
        if (primaryData.sessions || primaryData.event_sessions) {
          const sessions = primaryData.sessions || primaryData.event_sessions;
          console.log(`[SESSIONS] Creating ${sessions.length} sessions for ${primaryLocale}`);
          await createEventSessions(strapi, createdEvent.id, sessions);
        }

        // Step 2: If both locales were requested and we have data for the other locale, update to add localization
        const secondaryLocale = primaryLocale === 'en' ? 'fr-CA' : 'en';
        if (requestedLocale.includes(secondaryLocale) && jliveData[secondaryLocale]) {
          const secondaryData = jliveData[secondaryLocale];
          const secondaryEventData = mapJLiveToStrapiEvent(secondaryData, externalId, externalOrgId, siteSection);

          // Find or create categories for secondary locale
          const categoryIds = await findOrCreateCategories(
            strapi,
            secondaryData.categories || secondaryData.event_categories || [],
            secondaryLocale,
            siteSection
          );
          
          if (categoryIds.length > 0) {
            secondaryEventData.categories = categoryIds;
            console.log(`[CATEGORIES] Adding ${categoryIds.length} categories to ${secondaryLocale} event`);
          }

          console.log(`[UPDATE] Adding localization in locale: ${secondaryLocale}`);
          const localizedEvent = await strapi.documents('api::event.event').update({
            documentId: createdEvent.documentId,
            locale: secondaryLocale,
            data: secondaryEventData
          });

          createdLocales.push(secondaryLocale);
          console.log(`[SUCCESS] Localization added for locale: ${secondaryLocale}`);

          // Create sessions for secondary locale
          if (secondaryData.sessions || secondaryData.event_sessions) {
            const sessions = secondaryData.sessions || secondaryData.event_sessions;
            console.log(`[SESSIONS] Creating ${sessions.length} sessions for ${secondaryLocale}`);
            await createEventSessions(strapi, localizedEvent.id, sessions);
          }
        }
      }
    } else {
      // Existing event found, add missing localization using update
      console.log('[UPDATE] Adding localization to existing event');
      
      const existingEvent = allExistingEvents[0];
      const existingDocumentId = existingEvent.documentId;

      for (const locale of requestedLocale) {
        if (jliveData[locale]) {
          const eventData = mapJLiveToStrapiEvent(jliveData[locale], externalId, externalOrgId, siteSection);
          
          // Find or create categories for this locale
          const categoryIds = await findOrCreateCategories(
            strapi,
            jliveData[locale].categories || jliveData[locale].event_categories || [],
            locale,
            siteSection
          );
          
          if (categoryIds.length > 0) {
            eventData.categories = categoryIds;
            console.log(`[CATEGORIES] Adding ${categoryIds.length} categories to ${locale} event`);
          }
          
          console.log(`[UPDATE] Adding localization in locale: ${locale}`);
          const localizedEvent = await strapi.documents('api::event.event').update({
            documentId: existingDocumentId,
            locale: locale,
            data: eventData
          });

          createdLocales.push(locale);
          console.log(`[SUCCESS] Localization added for locale: ${locale}`);

          // Create sessions
          const jliveEventData = jliveData[locale];
          if (jliveEventData.sessions || jliveEventData.event_sessions) {
            const sessions = jliveEventData.sessions || jliveEventData.event_sessions;
            console.log(`[SESSIONS] Creating ${sessions.length} sessions for ${locale}`);
            await createEventSessions(strapi, localizedEvent.id, sessions);
          }

          if (!createdEvent) {
            createdEvent = localizedEvent;
          }
        }
      }
    }

    // Fetch the created event with populated fields for each locale
    const populatedEvents = {};
    
    for (const locale of createdLocales) {
      try {
        const populatedEvent = await strapi.documents('api::event.event').findOne({
          documentId: createdEvent.documentId,
          locale: locale,
          populate: ['event_sessions', 'categories', 'series']
        });
        
        if (populatedEvent) {
          populatedEvents[locale] = populatedEvent;
        }
      } catch (error) {
        console.error(`[ERROR] Failed to fetch populated event for ${locale}:`, error);
      }
    }

    ctx.send({
      success: true,
      message: `Event created successfully in locale(s): ${createdLocales.join(', ')}`,
      updates: {
        id: createdEvent?.id,
        documentId: createdEvent?.documentId,
        locales: createdLocales
      },
      data: populatedEvents,
      jliveData: jliveData
    });

  } catch (error) {
    console.error('❌ ERROR in addJLiveEvent:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    strapi.log.error('Error in addJLiveEvent:', error);
    ctx.throw(500, `Failed to add JLive event: ${error.message}`);
  }
}

module.exports = addJLiveEvent;

