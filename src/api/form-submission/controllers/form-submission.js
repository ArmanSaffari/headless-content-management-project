'use strict';

/**
 * form-submission controller
 */
const handleSubmission = require('./functions/handleSubmission');

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController(
  "api::form-submission.form-submission",
  ({ strapi }) => ({
    async handleSubmission(ctx) {
      return await handleSubmission(ctx, strapi);
    }
  })
);