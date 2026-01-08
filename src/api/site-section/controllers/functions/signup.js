/**
 * Signup Function
 * 
 * This function handles user registration with the following steps:
 * 1. Validates required fields (firstName, lastName, email, password)
 * 2. Creates a user in users-permissions plugin
 * 3. Creates a patron record linked to the user
 * 4. Uses database transaction to ensure atomicity
 */

const knex = require('../../../../utils/knex');

async function signup(ctx, strapi) {
  try {
    const { 
      firstName, 
      lastName, 
      email, 
      password,
      // Optional Patron fields
      date_of_birth,
      accessability,
      account_holder
    } = ctx.request.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return ctx.badRequest('firstName, lastName, email, and password are required');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return ctx.badRequest('Invalid email format');
    }

    // Validate password length (minimum 6 characters)
    if (password.length < 6) {
      return ctx.badRequest('Password must be at least 6 characters long');
    }

    // Create username from firstName and lastName
    const username = `${firstName} ${lastName}`;

    // Validate username length (minimum 3 characters)
    if (username.length < 3) {
      return ctx.badRequest('Username (firstName + lastName) must be at least 3 characters long');
    }

    // Check if user with email already exists
    const existingUserByEmail = await strapi.query('plugin::users-permissions.user').findOne({
      where: { email: email.toLowerCase() }
    });

    if (existingUserByEmail) {
      return ctx.badRequest('Email already exists');
    }

    // Check if user with username already exists
    const existingUserByUsername = await strapi.query('plugin::users-permissions.user').findOne({
      where: { username }
    });

    if (existingUserByUsername) {
      return ctx.badRequest('A user with this name already exists. Please use a different name.');
    }

    // Get the authenticated role (default role for new users)
    const authenticatedRole = await strapi.query('plugin::users-permissions.role').findOne({
      where: { type: 'authenticated' }
    });

    if (!authenticatedRole) {
      return ctx.internalServerError('Authenticated role not found');
    }

    // Use transaction to ensure both user and patron are created atomically
    const result = await knex.transaction(async (trx) => {
      // Create user with users-permissions plugin
      // Note: Strapi will automatically hash the password when using entityService
      const user = await strapi.entityService.create('plugin::users-permissions.user', {
        data: {
          username,
          email: email.toLowerCase(),
          password, // Will be automatically hashed by Strapi
          role: authenticatedRole.id,
          confirmed: true, // Auto-confirm the user (change to false if you want email confirmation)
          blocked: false,
          provider: 'local',
          isAdmin: false // Always set to false for security, ignore payload value
        }
      });

      // Create patron linked to the user
      const patronData = {
        first_name: firstName,
        last_name: lastName,
        user: user.id
      };

      // Add optional fields if provided
      if (date_of_birth !== undefined) {
        patronData.date_of_birth = date_of_birth;
      }
      if (accessability !== undefined) {
        patronData.accessability = accessability;
      }
      if (account_holder !== undefined) {
        patronData.account_holder = account_holder;
      }

      const patron = await strapi.entityService.create('api::patron.patron', {
        data: patronData
      });

      return { user, patron };
    });

    // Generate JWT token for the user
    const jwt = strapi.plugins['users-permissions'].services.jwt.issue({
      id: result.user.id
    });

    // Fetch the complete user with populated data (excluding sensitive fields)
    const userWithRelations = await strapi.entityService.findOne(
      'plugin::users-permissions.user',
      result.user.id,
      {
        populate: ['role', 'patron']
      }
    );

    // Remove password from response
    delete userWithRelations.password;

    strapi.log.info(`New user registered successfully: ${email}`);

    // Return success response with user data and JWT token
    ctx.body = {
      success: true,
      message: 'User registered successfully',
      user: userWithRelations,
      patron: result.patron,
      jwt
    };

  } catch (error) {
    strapi.log.error('Signup error:', error);
    
    // Handle specific errors
    if (error.message && error.message.includes('duplicate key')) {
      return ctx.badRequest('User with this email or username already exists');
    }
    
    return ctx.internalServerError('Failed to register user. Please try again.');
  }
}

module.exports = signup;

