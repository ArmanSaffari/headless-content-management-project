module.exports = {
  routes: [
    {
      method: "GET",
      path: "/events/sessions",
      handler: "event.getSessionsHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/events/sessions/:id",
      handler: "event.getEventByExternalIdHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/events/data/:docId",
      handler: "event.getDataHandler",  
      config: {
        policies: [],
      },
    },
    {
      method: "POST",
      path: "/events/jlive",
      handler: "event.addJLiveEventHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "PUT",
      path: "/events/jlive",
      handler: "event.syncJLiveEventHandler",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/events/jlive/:id",
      handler: "event.getJLiveEventByIdHandler",
      config: {
        policies: [],
      },
    },
  ],
};
