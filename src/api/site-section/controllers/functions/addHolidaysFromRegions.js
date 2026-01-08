const Holidays = require('date-holidays');

async  function addHolidaysFromRegions(ctx, strapi) {

try {
    const { siteSection, domain, year, regions } = ctx.request.body;

    if (!siteSection || !year || !Array.isArray(regions) || regions.length === 0) {
    return ctx.badRequest('siteSection (object), year, and regions[] are required');
    }

    const filters = domain
        ? { domains: { name: { $eqi: cleanDomain } } }
        : { title: { $eqi: siteSection } };

    // Step 1: Resolve the site-section entry using Strapi Entity Service
    const section = await strapi.entityService.findMany(
        "api::site-section.site-section",
        {
            filters,
            fields: ['id'],
            limit: 1,
        }
    );

    const siteSectionEntry = Array.isArray(section) ? section[0] : section;

    if (!siteSectionEntry || !siteSectionEntry.id) {
    return ctx.notFound('Site section not found');
    }

    const siteSectionId = siteSectionEntry.id;

    // Step 2: Fetch holidays
    const knex = strapi.db.connection;
    const seenDates = new Set();
    let added = 0;

    let allHolidaysFR = [];
    let allHolidaysEn = [];

    for (const region of regions) {
    const [country, state] = region.split('-');
    const hd = new Holidays(country, state || undefined);
    // Set to French and get holidays
    hd.setLanguages('fr');
    const holidaysFr = hd.getHolidays(2025);

    // Set to English and get holidays
    hd.setLanguages('en');
    const holidaysEn = hd.getHolidays(2025);
        const holidays = hd.getHolidays(year);

    allHolidaysFR.push(...holidaysFr);
    allHolidaysEn.push(...holidaysEn);
    // for (const holiday of holidays) {
    //     if (seenDates.has(holiday.date)) continue;
    //     seenDates.add(holiday.date);

    //     const exists = await knex('components_site_working_hours_exceptions as e')
    //     .join('site_sections_cmps as rel', 'rel.component_id', 'e.id')
    //     .where('e.date', holiday.date)
    //     .andWhere('rel.entity_id', siteSectionId)
    //     .andWhere('rel.field', 'workingHourExceptions')
    //     .andWhere('rel.component_type', 'site.working-hour-exception')
    //     .first();

    //     if (exists) continue;

    //     const [componentIdObj] = await knex('components_site_working_hours_exceptions')
    //     .insert({
    //         date: holiday.date,
    //         is_closed: true,
    //         description: `${holiday.name} (${region})`,
    //     })
    //     .returning('id');

    //     const componentId = componentIdObj?.id || componentIdObj;

    //     await knex('site_sections_cmps').insert({
    //     entity_id: siteSectionId,
    //     field: 'workingHourExceptions',
    //     component_id: componentId,
    //     component_type: 'site.working-hour-exception',
    //     });

    //     added++;
    // }
    }

    ctx.status = 200;
    ctx.body = {
        data: {
            holidaysFR: allHolidaysFR,
            holidaysEn: allHolidaysEn,
        },
    // added,
    // year,
    // regions,
    // siteSectionId,
    // message: `${added} holidays added to site-section for ${year}.`,
    };

} catch (error) {
    strapi.log.error(error);

    ctx.status = error.status || 500;
    ctx.body = {
    data: null,
    error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
    },
    };
}

} 

module.exports = addHolidaysFromRegions;