async function getSectionData(ctx, strapi) {
  try {
    const { domain, siteSection, locale } = ctx.query;

    if (!domain && !siteSection) {
      return ctx.badRequest("Please provide a domain or siteSection.");
    }

    let cleanDomain = null;
    if (domain) {
      cleanDomain = domain.replace(/^https?:\/\//, "").replace(/^www\./, "");
    }

    const filters = domain
      ? { domains: { name: { $eqi: cleanDomain } } }
      : { title: { $eqi: siteSection } };

    const localeFilter = locale ? { locale: { $eq: locale } } : {};

    const result = await strapi.documents("api::site-section.site-section").findFirst(
      {
        filters,
        locale,
        populate: {
          menus: {
            populate: "*",
          },
          footers: {
            populate: "*",
          },
          banners: {
            populate: "*",
            filters: {
              publishedAt: {
                $notNull: true,
              },
            },
          },
          domains: {
            populate: "*",
          },
          workingHours: {
            populate: "*",
          }
        },
      }
    );


    ctx.status = 200;
    ctx.body = {
      data: { ...result},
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

module.exports = getSectionData;
