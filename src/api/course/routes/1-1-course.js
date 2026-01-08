module.exports = {
  routes: [
    {
      method: "POST",
      path: "/courses/:id/publish-with-auto-archive",
      handler: "course.publishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/courses/:id/unpublish-with-auto-archive",
      handler: "course.unpublishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/courses/:id/restore",
      handler: "course.restoreHandler",
      config: {
        policies: [],
      },
    },
  ],
};
