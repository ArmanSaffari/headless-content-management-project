const { pathExists } = require("fs-extra");

module.exports = {
  routes: [
    {
      method: "POST",
      path: "/articles/:id/publish-with-auto-archive",
      handler: "article.publishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/articles/:id/unpublish-with-auto-archive",
      handler: "article.unpublishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/articles/:id/restore",
      handler: "article.restoreHandler",
      config: {
        policies: [],
      },
    },
  ],
};
