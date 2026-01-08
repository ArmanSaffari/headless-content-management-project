const knex = require('../../../../utils/knex');
const normalizeToDateOnly = require('../../../../utils/normalization/normalizeToDateOnly');

const daysOfWeekMap = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday"
];

async function getDailyInfoByMonth({ year, month, exceptionRecords, workingHours , locale = 'en' }) {
    console.log("exceptionRecords", exceptionRecords);
    const startDate = new Date(year, month - 1, 1);
    const days = [];

    const workingHourMap = [];
    while (startDate.getMonth() === month - 1) {
        const dateStr = startDate.toISOString().split('T')[0]; // "YYYY-MM-DD"
        const dayOfWeek = startDate.getDay(); // 0 = Sunday, 6 = Saturday
    
        const exceptionRecord = exceptionRecords.find(record => {
            const recordDate = new Date(record.date);
            return recordDate.toISOString().split('T')[0] === dateStr;
        }) || null;

        const isClosed = exceptionRecord ? exceptionRecord.is_closed ? true : false : workingHours[`${daysOfWeekMap[dayOfWeek]}IsClosed`];
        
        const startTime = exceptionRecord ? exceptionRecord.start_time : workingHours[`${daysOfWeekMap[dayOfWeek]}StartTime`];
        const startTimeObj = new Date (`2000-01-01T${startTime}`);
        const startTimeDisplay = (locale === 'fr' || locale === 'fr-CA') ? 
            startTimeObj.toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' }) : 
            startTimeObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
            
        const endTime = exceptionRecord ? exceptionRecord.end_time : workingHours[`${daysOfWeekMap[dayOfWeek]}EndTime`];
        const endTimeObj = new Date (`2000-01-01T${endTime}`);
        const endTimeDisplay = (locale === 'fr' || locale === 'fr-CA') ? 
            endTimeObj.toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' }) : 
            endTimeObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        const description = !exceptionRecord ? "" : 
        (locale === 'fr' || locale === 'fr-CA') ? exceptionRecord.description_fr : exceptionRecord.description_en;

        const message = (locale === 'fr' || locale === 'fr-CA') ?
            isClosed ? "Fermé" : `${startTimeDisplay} - ${endTimeDisplay}` :
            isClosed ? "Closed" : `${startTimeDisplay} - ${endTimeDisplay}`;
                    
        days.push({
            date: dateStr,
            dayOfWeek,
            isException: exceptionRecord ? true : false,
            isClosed: isClosed,
            startTime: (startTime && !isClosed) ? startTimeDisplay : null,
            endTime: (endTime && !isClosed) ? endTimeDisplay : null,
            message: message,
            description: description
        });
    
        startDate.setDate(startDate.getDate() + 1);
      }
    
      return days;
    }
    
async function getMonthlyWorkingHours(ctx, strapi) {

    try {
        const { year, month, domain, siteSection, locale = 'en' } = ctx.request.query;

        if (!domain && !siteSection) {
            return ctx.badRequest("Please provide a domain or siteSection.");
        }
    
        if(!year || !year.match(/^\d{4}$/) || !month || !month.match(/^([1-9]|1[0-2])$/)) {
            return ctx.badRequest("Please provide valid year and month.");
        }

        let cleanDomain = null;
        if (domain) {
        cleanDomain = domain.replace(/^https?:\/\//, "").replace(/^www\./, "");
        }

        const filters = domain
        ? { domains: { name: { $eqi: cleanDomain } } }
        : { title: { $eqi: siteSection } };

        const { id, workingHours } = await strapi.documents( "api::site-section.site-section").findFirst(
        {
            filters,
            populate: {
                workingHours: {
                    populate: "*"
                }
            }
        });

        if (!workingHours) {
            throw new Error("No working hours found.");
        }

        const start = new Date(year, month - 1, 1);
        const end   = new Date(year, month, 1); // first day of the *next* month

        const exceptionRecords = await knex('components_site_working_hours_exceptions as exceptions')
        .join('site_sections_cmps as comps', 'comps.cmp_id', 'exceptions.id')
        .where('comps.entity_id', id)
        .andWhere('comps.component_type', 'site.working-hours-exception')
        .andWhereBetween('exceptions.date', [start, end]) 
        .select('*');

        const daysInfoByMonth = await getDailyInfoByMonth({
            year,
            month,
            exceptionRecords,
            workingHours,
            locale
        })

        const monthName = new Date(2000, month - 1).toLocaleString('en-US', { month: 'long' });

        ctx.status = 200;
        ctx.body = {
            data: {
                month: month,
                year: year,
                monthName: monthName,
                daysInfoByMonth: daysInfoByMonth,
                usualWorkingHours: workingHours
            }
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

module.exports = getMonthlyWorkingHours;