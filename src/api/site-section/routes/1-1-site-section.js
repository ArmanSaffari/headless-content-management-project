module.exports = {
  routes: [
    {
      method: "GET",
      path: "/sites",
      handler: "site-section.getSectionDataHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/daily-notification",
      handler: "site-section.getDailyNotificationHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'DailyNotification',
          description: 'Get daily notification'
        }
      },
    },
    {
      method: "POST",
      path: "/add-holidays",
      handler: "site-section.addHolidaysFromRegionsHandler",
      config: {
        policies: [],
        description: 'Add Quebec and Canada holidays to a site section',
        tag: {
          name: 'AddHolidays',
          description: 'Manage working hour exceptions for holidays'
        }
      }        
    },
    {
      method: "GET",
      path: "/monthly-working-hours",
      handler: "site-section.getMonthlyWorkingHoursHandler",
      config: {
        auth: false,
        policies: [],
      },
      tag: {
        name: 'MonthlyWorkingHours',
        description: 'Get monthly working hours'
      }
    },
    {
      method: "GET",
      path: "/search",
      handler: "site-section.searchHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'Search',
          description: 'Search across multiple content types using Fuse.js'
        }
      }
    },
    {
      method: "GET",
      path: "/search/suggestions",
      handler: "site-section.getSuggestionsHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'SearchSuggestions',
          description: 'Get search suggestions/autocomplete'
        }
      }
    },
    {
      method: "POST",
      path: "/search/reindex",
      handler: "site-section.reindexHandler",
      config: {
        policies: [],
        tag: {
          name: 'SearchReindex',
          description: 'Reindex content for search - triggers complete re-indexing'
        }
      }
    },
    {
      method: "GET",
      path: "/search/status",
      handler: "site-section.getIndexStatusHandler",
      config: {
        auth: false,
        policies: [],
        tag: {
          name: 'SearchStatus',
          description: 'Get search index status and statistics'
        }
      }
    },
    {
      method: "POST",
      path: "/search/content-types",
      handler: "site-section.manageContentTypesHandler",
      config: {
        policies: [],
        tag: {
          name: 'SearchContentTypes',
          description: 'Manage searchable content types configuration'
        }
      }
    },
    {
      method: "POST",
      path: "/signup",
      handler: "site-section.signupHandler",
      config: {
        auth: {
          strategies: ['users-permissions', 'api-token']
        },
        policies: [],
        tag: {
          name: 'Signup',
          description: 'Register a new user with patron account'
        }
      }
    }
  ],
};
