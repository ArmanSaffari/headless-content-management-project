const knex = require('../../../../utils/knex');
const normalizeToDateOnly = require('../../../../utils/normalization/normalizeToDateOnly');


function getNotification(hours, locale) {
    const { date, weekDay, isClose, startTime, endTime, description_en, description_fr} = hours;

    const dateObj=new Date(date);

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    }
    const enFormat = new Intl.DateTimeFormat('en-CA', options).format(dateObj);
    const frFormat = new Intl.DateTimeFormat('fr-CA', options).format(dateObj);

    let notification;
    if (hours.isClose) {

        notification =
        locale === 'fr' || locale === 'fr-CA'
            ? `Ferme Aujourd’hui (${frFormat})${ description_fr ? ` : ${description_fr}` : ""}`
            : `Closed Today (${enFormat})${ description_en ? ` ${description_en}` : ""}`;
    } else {
        notification =
        locale === 'fr' || locale === 'fr-CA'
            ? `Ouvert Aujourd’hui (${frFormat}): de ${startTime?.slice(0, 5)} à ${endTime?.slice(0, 5)}`
            : `Open Today (${enFormat}): ${startTime?.slice(0, 5)} to ${endTime?.slice(0, 5)}`;
    }

    return notification;
}

async function getDailyNotification(ctx, strapi) {

    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const daysOfWeek_fr = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

try {

    const { date , domain, locale, siteSection } = ctx.query;

    // console.log("domain", domain);
    // console.log("siteSection", siteSection);
    // console.log("locale", locale);
    // console.log("date", date);

    if (!domain && !siteSection) {
      return ctx.badRequest("Please provide a domain or siteSection.");
    }

    if(!date) {
        return ctx.badRequest("Please provide a date.");
    } 

    const normalizedDate = await normalizeToDateOnly(date);
 
    // console.log("normalizedDate", normalizedDate);

    const dateObj = new Date(normalizedDate);
    const dayIndex = dateObj.getDay();

    const dayName = daysOfWeek[dayIndex];
    const dayName_fr = daysOfWeek[dayIndex];
    
    let cleanDomain = null;

    if (domain) {
      cleanDomain = domain.replace(/^https?:\/\//, "").replace(/^www\./, "");
    }

    const filters = domain
      ? { domains: { name: { $eqi: cleanDomain } } }
      : { title: { $eqi: siteSection } };

    const result = await strapi.documents("api::site-section.site-section").findMany(
      {
        filters,
        populate: {
            workingHours: {
                populate: "*"
            }
        }
    });

    if (!result || result.length === 0 || !result[0].id) {
        return ctx.badRequest("No site section found.");
    }

    const usualWorkingHours = {
        date: normalizedDate,
        weekDay: locale === 'fr' || locale === 'fr-CA' ? dayName_fr : dayName,
        isClose: result[0].workingHours[`${dayName}IsClosed`] || null,
        startTime:  result[0].workingHours[`${dayName}StartTime`] || null,
        endTime:  result[0].workingHours[`${dayName}EndTime`] || null,
    }

    // const results = await knex('components_site_working_hours_exceptions')
    //     .select('*')
    //     .where({date: normalizedDate});

    const exceptionRecords = await knex('components_site_working_hours_exceptions as exceptions')
        .join('site_sections_cmps as comps', 'comps.cmp_id', 'exceptions.id')
        .where('comps.entity_id', result[0].id)
        .andWhere('comps.component_type', 'site.working-hours-exception')
        .andWhere('exceptions.date', normalizedDate)
        .select('*')

    let notification = "";
    if(exceptionRecords.length > 0) {
        const exceptionHours = {
            isClose: exceptionRecords[0].is_closed,
            startTime: exceptionRecords[0].start_time,
            endTime: exceptionRecords[0].end_time,
            weekDay: locale === 'fr' || locale === 'fr-CA' ? dayName_fr : dayName,
            date: normalizedDate,
            description_en: exceptionRecords[0].description_en,
            description_fr: exceptionRecords[0].description_fr,
        }
        notification = getNotification(exceptionHours, locale || "en");
    } else {
        notification = getNotification(usualWorkingHours, locale || "en");
    }

    console.log("exceptionRecords", exceptionRecords);

    ctx.status = 200;
    ctx.body = {
      data: {
        notification: notification,
        workingHours: result[0].workingHours,
        usualWorkingHours: usualWorkingHours,
        workingHoursExceptions: exceptionRecords
       },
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

module.exports = getDailyNotification;