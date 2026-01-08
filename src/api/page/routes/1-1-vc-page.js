module.exports = {
  routes: [
    {
      method: "POST",
      path: "/pages/:id/publish-with-auto-archive",
      handler: "page.publishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/pages/:id/unpublish-with-auto-archive",
      handler: "page.unpublishWithAutoArchiveHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/pages/:id/restore",
      handler: "page.restoreHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/pages/:id/test",
      handler: "page.test",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/pages/all",
      handler: "page.getAllWithStatus",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/page/:slug(.*)",
      handler: "page.getPageBySlugHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/pages/:id/related",
      handler: "page.getRelatedPagesHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/pages/:id/withinsearch",
      handler: "page.getWithinSearchHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/pages/:id/siblings",
      handler: "page.getSiblingsHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/pages/children",
      handler: "page.getAllChildrenHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/pages/full-url",
      handler: "page.getFullUrlByDocumentIdHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/pages/:id/add-section",
      handler: "page.addSectionToBlocksHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/pages/:id/clone-section",
      handler: "page.cloneSectionHandler",
      config: {
        policies: [],
      },
    },
  ],
};
