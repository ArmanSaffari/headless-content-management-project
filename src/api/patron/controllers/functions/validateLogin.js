'use strict';

/**
 * Validate Magic Token Handler
 * 
 * Validates a magic token and issues a JWT for authentication
 * 
 * @param {Object} ctx - Koa context
 * @param {Object} strapi - Strapi instance
 */

async function validateLogin(ctx, strapi) {
  try {
    const { code, email } = ctx.request.body;

    if (!code || !email) {
      return ctx.badRequest('Code and email are required');
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Find user by email
    const user = await strapi.query('plugin::users-permissions.user').findOne({
      where: { email: normalizedEmail },
      populate: ['role', 'patron']
    });

    if (!user) {
      return ctx.badRequest('Invalid code or email');
    }

    // Check if user is blocked
    if (user.blocked) {
      return ctx.unauthorized('Your account has been blocked');
    }

    // Find the magic token
    const magicToken = await strapi.entityService.findMany('api::magic-token.magic-token', {
      filters: {
        code: code.toString().trim(),
        user: user.id,
        used: false
      },
      populate: ['user']
    });

    if (!magicToken || magicToken.length === 0) {
      return ctx.badRequest('Invalid or expired code');
    }

    const token = magicToken[0];

    // Check if token has expired
    const now = new Date();
    const expiresAt = new Date(token.expiresAt);

    if (now > expiresAt) {
      // Mark token as used even if expired
      await strapi.entityService.update('api::magic-token.magic-token', token.id, {
        data: { used: true }
      });
      return ctx.badRequest('Token has expired, please try again');
    }

    // Verify code matches
    if (token.code !== code.toString().trim()) {
      return ctx.badRequest('Invalid code');
    }

    // Get current request IP and user agent
    const currentIp = 
    ctx.request.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    ctx.request.get('x-real-ip') ||
    ctx.ip;

    const currentUserAgent = ctx.request.headers['user-agent'];

    // Verify IP address matches
    // if (token.ipAddress && token.ipAddress !== currentIp) {
    //   return ctx.badRequest('IP address mismatch. Please request a new code from your original device.');
    // }

    // Verify user agent matches
    // if (token.userAgent && token.userAgent !== currentUserAgent) {
    //   return ctx.badRequest('Device mismatch. Please request a new code from your original device.');
    // }

    // Mark token as used
    await strapi.entityService.update('api::magic-token.magic-token', token.id, {
      data: { used: true }
    });

    // Generate JWT token
    const jwt = strapi.plugins['users-permissions'].services.jwt.issue({
      id: user.id
    });

    // Fetch complete user data with relations
    const userWithRelations = await strapi.entityService.findOne(
      'plugin::users-permissions.user',
      user.id,
      {
        populate: ['role', 'patron']
      }
    );

    // Remove password from response
    delete userWithRelations.password;

    strapi.log.info(`User authenticated via magic token: ${user.email}`);

    // Return success response with JWT and user data
    return ctx.send({
      success: true,
      message: 'Authentication successful',
      jwt,
      user: userWithRelations
    });

  } catch (error) {
    strapi.log.error('Validate magic token error:', error);
    return ctx.internalServerError('Failed to validate magic token');
  }
}

module.exports = validateLogin;

