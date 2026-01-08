const { pathExists } = require("fs-extra");

module.exports = {
  routes: [
    {
      method: "POST",
      path: "/presses/:id/publish-with-auto-archive",
      handler: "press.publishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/presses/:id/unpublish-with-auto-archive",
      handler: "press.unpublishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/presses/:id/restore",
      handler: "press.restoreHandler",
      config: {
        policies: [],
      },
    },
  ],
};
