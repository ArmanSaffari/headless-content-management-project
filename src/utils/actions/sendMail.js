// path: src/utils/sendEmail.js
/**
 * sendEmail – convenience wrapper around Strapi's email plugin
 *
 * @param {Object}  options
 * @param {string|string[]} options.to          – One or more recipients
 * @param {string}          options.subject     – Email subject line
 * @param {string}          [options.text]      – Plain-text body
 * @param {string}          [options.html]      – HTML body (optional)
 * @param {string}          [options.from]      – Override defaultFrom (optional)
 * @param {string|string[]} [options.replyTo]   – Override defaultReplyTo (optional)
 *
 * @returns {Promise<void>}
 */


module.exports = async function sendEmail({action, values, options, strapi}) {
   
    try {
      // Log all incoming fields for debugging
      strapi.log.info('📧 sendEmail - Incoming fields:', JSON.stringify({
        action,
        values,
        options
      }, null, 2));
      
    //   merge defaults configured in config/plugins.js
      const defaultFrom    = process.env.DEFAULT_FROM_EMAIL;
      const defaultReplyTo = process.env.DEFAULT_REPLY_TO_EMAIL;
      const defaultTo = process.env.ADMIN_EMAIL;

      // Build recipients list
      let recipients =  action?.to || [];

      if (action?.responseToUser) {
        recipients = [ ...recipients, values.email ];
      }

      if (action?.isMultipleRecipients) {
        recipients = action?.recipients;
      }

      if (action?.isConditionalRecipients && action?.conditionalRecipients) {
        const conditionalRecipients = action?.conditionalRecipients;
        for (const field of Object.keys(conditionalRecipients)) {
          const fieldValue = values[field];
          const fieldConditions = conditionalRecipients[field];
          if (fieldValue && fieldConditions?.length > 0) {
            for (const condition of fieldConditions) {
              if (fieldValue === condition.value) {
                recipients = [ ...recipients, ...condition.recipients];
                break;
              }
            }
          }
        }
      }

      if (!recipients || recipients.length === 0) {
        recipients = [ defaultTo ];
      }

      const subjectOriginal = action?.subject || action?.template?.subject || options.subject || "";
      const htmlOriginal = action?.html || action?.template?.html || options.html || "";
      const textOriginal = action?.text || action?.template?.text || options.text || "";

      // const recipients = action?.responseToUser ? values.email : options.to || defaultTo;

      if (!recipients) {
        throw new Error("No recipients found");
      }

      let subject = subjectOriginal;
      let html = htmlOriginal;
      let text = textOriginal;

      if (subjectOriginal && htmlOriginal) {

        //construct values in the email body and subject

        const valuesString = Object.entries(values)
        .filter(([key]) => key !== 'captchaToken' && key !== 'token')
        .map(([key, value]) => {
          const displayValue =
            typeof value === 'object' ? JSON.stringify(value, null, 2) : value;
          return `${key}: ${displayValue}`;
        })
        .join('\n');

        const currentYear = new Date().getFullYear();

        const fieldValues = {
          ...values,
          formName: action?.form?.title || action?.form?.name,
          formId: action?.form?.id,
          locale: options.locale || 'en',
          formValues: valuesString,
          currentYear: currentYear,
        };

        for (const key in fieldValues) {
            subject = await subject.replaceAll(`{{${key}}}`, fieldValues[key]);
            html = await html.replaceAll(`{{${key}}}`, fieldValues[key]);
            text = await text.replaceAll(`{{${key}}}`, fieldValues[key]);
        }

      await strapi
        .plugin('email')
        .service('email')
        .send({
          // fall back on plugin defaults when not provided
          from:     options.from     || defaultFrom,
          replyTo:  options.replyTo  || defaultReplyTo,
          to:       recipients,
          subject:  subject,
          text:     text,   // send at least text or html (or both)
          html:     html,
        });

        strapi.log.info(`✅ Email sent → ${recipients}`);

    } else {
        strapi.log.error('❌ Email failed: No template found');
    }
    } catch (err) {
      strapi.log.error('❌ Email failed', err);
      return { success: false, throwError: action?.errorOnFailure || false, error: err };
    }
  };
  