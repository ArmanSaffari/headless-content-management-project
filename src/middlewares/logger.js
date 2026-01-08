// src/middlewares/logger.js

module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    const startTime = Date.now();

    const user = ctx.state?.user;
    const userInfo = user
      ? `User ID: ${user.id} (${user.email || user.username})`
      : "Unauthenticated";

    // Get real IP (with fallback chain)
    const realIp = 
      ctx.request.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      ctx.request.get('x-real-ip') ||
      ctx.ip;

    // Log incoming request
    strapi.log.info(
      `➡️  ${ctx.method} ${ctx.url} - IP: ${realIp} - ${userInfo}`
    );

    try {
      await next();
    } catch (err) {
      strapi.log.error(
        `❌ ${ctx.method} ${ctx.url} - ${err.status || 500} - ${err.message} - ${userInfo} - IP: ${realIp}`
      );
      throw err;
    }

    const duration = Date.now() - startTime;

    // Log response
    strapi.log.info(
      `⬅️  ${ctx.method} ${ctx.url} - ${ctx.status} - ${duration}ms - ${userInfo}`
    );

    // Optional: Save to DB
    // await strapi.entityService.create('api::log.log', {
    //   data: {
    //     method: ctx.method,
    //     url: ctx.url,
    //     status: ctx.status,
    //     duration,
    //     ip: realIp,
    //     user: user?.id || null,
    //   }
    // });
  };
};
