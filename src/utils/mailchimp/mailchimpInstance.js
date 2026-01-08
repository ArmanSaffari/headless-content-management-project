// lib/mailchimpInstance.js
const axios = require('axios');

const apiKey = process.env.MAILCHIMP_API_KEY; // e.g., 'abc123-us21'
const dc = apiKey.split('-')[1];             // extract 'us21' from API key

const mailchimp = axios.create({
  baseURL: `https://${dc}.api.mailchimp.com/3.0/`,
  auth: {
    username: 'anystring', // Mailchimp requires any string here
    password: apiKey,
  },
  headers: {
    'Content-Type': 'application/json',
  },
});

module.exports = mailchimp;