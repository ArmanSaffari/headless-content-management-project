module.exports = [
  "strapi::logger",
  "strapi::errors",
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "frame-ancestors": ["*"],
        },
      },
    },
  },
  "strapi::cors",
  // {
  //   name: "strapi::cors",
  //   config: {
  //     enabled: process.env.CORS_ORIGINS ? true : false,
  //     origin: process.env.CORS_ORIGINS
  //       ? JSON.parse(process.env.CORS_ORIGINS)
  //       : [],
  //     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
  //     headers: ["Content-Type", "Authorization", "Origin", "Accept"],
  //     keepHeaderOnError: false,
  //   },
  // },
  "strapi::poweredBy",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
  {
    name: "global::filter-not-deleted",
    resolve: "./src/middlewares/filter-not-deleted",
  },
  {
    name: "global::logger",
    resolve: "./src/middlewares/logger",
    config: {},
  },
];
