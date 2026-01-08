// lib/mailchimp.js
const crypto = require('crypto');
const mailchimp = require('./mailchimpInstance.js');

async function addOrUpdateSubscriber({listId, email, mergeFields = {}}) {
  const subscriberHash = crypto
    .createHash('md5')
    .update(email.toLowerCase())
    .digest('hex');

  try {
    const res = await mailchimp.put(`/lists/${listId}/members/${subscriberHash}`, {
      email_address: email,
      status_if_new: 'subscribed',
      merge_fields: mergeFields,
    });
    return res.data;

  } catch (error) {
    throw error;
  }
}

module.exports = addOrUpdateSubscriber;