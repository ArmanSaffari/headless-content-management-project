module.exports = {
    routes: [
      {
        method: "GET",
        path: "/me",
        handler: "patron.getMeHadler",
        config: {
          policies: [],
        },
      },
      {
        method: "GET",
        path: "/my-orders",
        handler: "patron.getMyOrdersHandler",
        config: {
          policies: [],
        },
      },
      {
        method: "GET",
        path: "/my-attendees",
        handler: "patron.getMyAttendeesHandler",
        config: {
          policies: [],
        },
      },
      {
        method: "POST",
        path: "/easy-login",
        handler: "patron.easyLoginHandler",
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: "POST",
        path: "/validate-login",
        handler: "patron.validateLoginHandler",
        config: {
          policies: [],
          auth: false,
        },
      },
      
    ],
  };
  