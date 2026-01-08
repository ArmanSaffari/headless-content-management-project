module.exports = {
  routes: [
    {
      method: "GET",
      path: "/routes/:siteSection/tree",
      handler: "page-route.getRoutesTreeHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Routes tree',
          description: 'Get nested tree structure of all routes in a site section (up to 10 levels deep)'
        }
      },
    },
    {
      method: "GET",
      path: "/routes/:siteSection/exclude",
      handler: "page-route.getPagesByRouteExcludeHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Pages excluding routes',
          description: 'Get all pages from site section excluding children/descendants of specified routes'
        }
      },
    },
    {
      method: "GET",
      path: "/routes/:siteSection/include",
      handler: "page-route.getPagesByRouteIncludeHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Pages including routes',
          description: 'Get only pages from site section that are children/descendants of specified routes'
        }
      },
    },
    {
      method: "GET",
      path: "/routes/:siteSection",
      handler: "page-route.getPagesByRouteHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Pages by site section/route',
          description: 'Get pages by site section and optional route with standard Strapi query params'
        }
      },
    },
    {
      method: "GET",
      path: "/archives/workshops",
      handler: "page-route.getArchivesWorkshopsHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Archives Workshops',
          description: 'Archives workshops route'
        }
      },
    },
    {
      method: "GET",
      path: "/archives/exhibitions",
      handler: "page-route.getArchivesExhibitionsHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Archives Exhibitions',
          description: 'Archives exhibitions route'
        }
      },
    },
    {
      method: "GET",
      path: "/archives/collections",
      handler: "page-route.getArchivesCollectionsHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Archives Collections',
          description: 'Archives collections route'
        }
      }        
    }
  ],
};
