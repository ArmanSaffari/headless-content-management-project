'use strict';

/**
 * Request Magic Token Handler
 * 
 * Generates a magic token for passwordless authentication and sends it via email
 * 
 * @param {Object} ctx - Koa context
 * @param {Object} strapi - Strapi instance
 */

const crypto = require('crypto');
const sendMail = require('../../../../utils/actions/sendMail');

async function easyLogin(ctx, strapi) {
  try {
    const { email } = ctx.request.body;

    if (!email) {
      return ctx.badRequest('Email is required');
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Find user by email
    const user = await strapi.query('plugin::users-permissions.user').findOne({
      where: { email: normalizedEmail }
    });

    if (!user) {
      // For security, don't reveal if user exists or not
      return ctx.send({
        message: 'If an account with this email exists, a magic code has been sent.'
      });
    }

    // Check if user is blocked
    if (user.blocked) {
      return ctx.send({
        success: true,
        message: 'If an account with this email exists, a magic code has been sent.'
      });
    }

    // Generate a secure random token (6-digit code)
    const code = crypto.randomInt(100000, 999999).toString();

    // Set expiration (5 minutes from now)
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // Get client IP and user agent
    const ipAddress =
      ctx.request.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      ctx.request.get('x-real-ip') ||
      ctx.ip;

    const userAgent = ctx.request.header['user-agent'] || '';

    console.log('ipAddress', ipAddress);
    console.log('userAgent', userAgent);
    
    // Invalidate any existing unused tokens for this user
    const existingTokens = await strapi.entityService.findMany('api::magic-token.magic-token', {
      filters: {
        user: user.id,
        used: false,
        expiresAt: {
          $gt: new Date()
        }
      }
    });

    // Mark existing tokens as used
    for (const token of existingTokens) {
      await strapi.entityService.update('api::magic-token.magic-token', token.id, {
        data: { used: true }
      });
    }

    // Create new magic token
    const magicToken = await strapi.entityService.create('api::magic-token.magic-token', {
      data: {
        code,
        user: user.id,
        expiresAt,
        used: false,
        ipAddress,
        userAgent
      }
    });

    // Send email with magic token (isolated - don't fail the whole endpoint if email fails)
    try {
      const emailResult = await sendMail({
        action: {
          to: [user.email],
          subject: 'Your Magic Link Code',
          text: `Your magic link code is: {{code}}\n\nThis code will expire in 5 minutes.\n\nIf you did not request this code, please ignore this email.`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2>Your Magic Link Code</h2>
              <p>Use this code to sign in to your account:</p>
              <div style="background-color: #f5f5f5; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; margin: 20px 0;">
                {{code}}
              </div>
              <p style="color: #666;">This code will expire in 5 minutes.</p>
              <p style="color: #999; font-size: 12px;">If you did not request this code, please ignore this email.</p>
            </div>
          `
        },
        values: {
          code: code
        },
        options: {},
        strapi: strapi
      });

      if (emailResult && emailResult.success === false) {
        strapi.log.error('Failed to send magic token email:', emailResult.error);
      }
    } catch (emailError) {
      // Log the error but don't fail the request - token was created successfully
      strapi.log.error('Failed to send magic token email:', emailError);
    }

    return ctx.send({
      success: true,
      message: 'Magic link code has been sent to your email.'
    });

  } catch (error) {
    strapi.log.error('Request magic token error:', error);
    return ctx.internalServerError('Failed to process magic token request');
  }
}

module.exports = easyLogin;

