const getForm = require('./getForm');
const validateAjv = require('./validateAjv');
const validateTurnstile = require('../../../../utils/validation/validateTurnstile');
const sendMail = require('../../../../utils/actions/sendMail');
const sendToMailchimp = require ('../../../../utils/actions/sendToMailchimp')

const actionsMap = {
  "action.send-email": sendMail,
  "action.send-to-mailchimp": sendToMailchimp,
}

async function handleSubmission(ctx, strapi) {

  let form;

  try {
    const { id } = ctx.params;
    
    const locale = (ctx.query.locale === "fr-CA" || ctx.query.locale === "fr") ? "fr-CA" : "en";

    if (!id || id === "undefined") {
      return ctx.badRequest("Form ID is required");
    }

    const values = ctx.request.body;

    if (!ctx.request.body || !values) {
      return ctx.badRequest("Form values are required");
    }

    form = await getForm(id, locale);

    if (!form) {
      return ctx.badRequest("Form not found");
    }

    if (form.captchaEnabled) {
      const captchaResult = await validateTurnstile(ctx);

      if (!captchaResult.success) {
        return ctx.badRequest("Captcha validation failed");
      }
    }
    if (form.validationSchema) {
      const validationResult = validateAjv(values, form.validationSchema);

      if (!validationResult.success) {
        const errorMessages = validationResult.errors.map(err => err.message);

        return ctx.badRequest("Validation failed: " , {validationErrors: validationResult.errors});
      }
    }

    // pre-submission actions
    if (form?.preSubmissionActions?.length > 0) {
      for (const action of form.preSubmissionActions) {
        const actionFunction = actionsMap[action.__component];
        if (action?.enabled && actionFunction) {
          const result = await actionFunction({
            action,
            values,
            options: {locale, formName: form.name, formId: form.id},
            strapi
          });
          if (!result?.success && result?.throwError) {
            return ctx.badRequest(result.error || "Action failed");
          }
        }
      }
    }

    // Save the submission to database
    const { captchaToken, ...restOfValues } = values;
    
    const submission = await strapi.documents("api::form-submission.form-submission").create({
      data: {
        formDocumentId: id,
        email: values.email,
        values: restOfValues,
        form: form.id,
      }
    });

    
    //post submission actions
    if (form?.postSubmissionActions?.length > 0) {
      for (const action of form.postSubmissionActions) {
        const actionFunction = actionsMap[action.__component];
        if (action?.enabled && actionFunction) {
          const result = await actionFunction({
            action,
            values,
            options: {locale, formName: form.name, formId: form.id},
            strapi
          });
          if (!result?.success && result?.throwError) {
            return ctx.badRequest(result.error || "Action failed");
          }
        }
      }
    }

    ctx.body = {
      message: form?.successMessage || "Form Submission Received",
      success: true
    };

  } catch (error) {
    strapi.log.error('Form submission error:', error);

    //onError Actions
    if (form?.onErrorActions?.length > 0) {
      for (const action of form.onErrorActions) {
        const actionFunction = actionsMap[action.__component];
        if (action?.enabled && actionFunction) {
          const result = await actionFunction({
            action,
            values,
            options: {locale, formName: form.name, formId: form.id},
            strapi
          });
        }
      }
    }

    ctx.status = error.status || 500;
    ctx.body = {
      data: null,
      error: {
        status: error.status || 500,
        name: error.name || "InternalServerError",
        message: error.message || "An unexpected error occurred",
        details: error.details || {},
      },
    };
  }

}

module.exports = handleSubmission;