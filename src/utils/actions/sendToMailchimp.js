/**
 * sendToMailchimp – sends form data to Mailchimp using data mapping
 *
 * @param {Object}  action
 * @param {string}  action.listId       – Mailchimp list ID
 * @param {Array}   [action.dataMapping] – Array of mapping objects with 'form' and 'mailchimp' properties
 * @param {Object}  values              – Form submission values
 * @param {Object}  options             – Additional options
 * @param {Object}  strapi              – Strapi instance
 *
 * @returns {Promise<Object>}
 */

const addOrUpdateSubscriber = require('../mailchimp/addOrUpdateSubscriber');

module.exports = async function sendToMailchimp({action, values, options, strapi}) {
   
    try {

      const listId = action?.listId;

      if (!listId) {
        strapi.log.error('❌ Mailchimp failed: No list ID found');
        return { success: false, throwError: action?.errorOnFailure || false, error: "No list ID found" };
      }

      // Create merge fields based on dataMapping if available
      let mergeFields = {};
      
      if (action.dataMapping && Array.isArray(action.dataMapping) && action.dataMapping.length > 0) {
        // Use dataMapping to create merge fields        
        action.dataMapping.forEach(mapping => {
          const formField = mapping.form;
          const mailchimpField = mapping.mailchimp;
          
          if (formField && mailchimpField && values.hasOwnProperty(formField)) {
            mergeFields[mailchimpField] = values[formField];
          }
        });
        
      } else {
        // Fallback to current behavior - use all values as merge fields
        mergeFields = values;
      }

      const mailchimpResponse = await addOrUpdateSubscriber({listId, email: values.email, mergeFields});
      
      strapi.log.info(`✅ Data sent to Mailchimp`);

      return { success: true, data: { message: "Data sent to Mailchimp" } };

    } catch (err) {
      strapi.log.error('❌ Mailchimp failed', err);
      return { success: false, throwError: action?.errorOnFailure || false, error: err };
    }
  };
  