module.exports = {
  routes: [
    {
      method: "POST",
      path: "/forms/:id/submission",
      handler: "form-submission.handleSubmission",
      config: {
        auth: false,
        policies: [],
      },
    }
  ]

};
