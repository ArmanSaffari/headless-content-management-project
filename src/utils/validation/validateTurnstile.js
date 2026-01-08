const axios = require('../axios/axiosInstance');

/**
 * Validates the Turnstile widget token via Cloudflare API.
 * @param {import('@strapi/strapi').Context} ctx - Koa context object from Strapi
 * @returns {Promise<boolean>} Whether the token is valid
 */
async function validateTurnstile(ctx) {
  const cfToken = ctx.request.body['captchaToken'];
  const remoteIp = ctx.request.ip;

  if (!cfToken) {
    ctx.badRequest('Missing Turnstile token');
    return {success: false, errors: ['Missing Turnstile token']};
  }
  try {
    const secretKey = process.env.TURNSTILE_SECRET_KEY;

    const response = await axios.post(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      new URLSearchParams({
        secret: secretKey,
        response: cfToken,
        remoteip: remoteIp,
      }),
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }
    );

    const result = response.data;

    if (!result.success) {
      return { success: false, errors: result['error-codes'] || [] };
    }

    return { success: true};
  } catch (error) {
    ctx.internalServerError('Verification failed', {
      error: error.message,
    });
    return false;
  }
}

module.exports = validateTurnstile;
