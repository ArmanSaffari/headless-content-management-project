module.exports = {
    routes: [
      {
        method: "GET",
        path: "/donation-campaigns/:docId/info",
        handler: "donation-campaign.info",
        config: {
          policies: [],
        },
      },
    ],
  };