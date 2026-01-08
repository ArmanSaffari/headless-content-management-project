/**
 * Auth Access Control Middleware
 * 
 * This middleware provides three-tier authentication:
 * 1. API Token access - full access if valid API token
 * 2. Admin User access - full access if user has admin permissions
 * 3. Regular User access - filtered access (only user's own data)
 */

module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    try {
      // Check for API Token authentication first
      const authHeader = ctx.request.header.authorization;
      
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        
        // Check if it's an API token (Strapi's built-in API token system)
        try {
          // Verify API token using Strapi's internal method
          const apiToken = await strapi.admin.services.token.checkSaltedToken(token);
          
          if (apiToken) {
            // Valid API token - grant full access
            strapi.log.info('🔑 API Token authentication successful');
            ctx.state.isApiToken = true;
            ctx.state.hasFullAccess = true;
            return await next();
          }
        } catch (apiTokenError) {
          // Not a valid API token, continue to user authentication
          strapi.log.debug('Token is not a valid API token, checking user authentication');
        }
      }

      // Check for user authentication (JWT from users-permissions plugin)
      let user = null;
      
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        
        try {
          // Verify JWT token using users-permissions plugin
          const decoded = await strapi.plugins['users-permissions'].services.jwt.verify(token);
          
          if (decoded && decoded.id) {
            // Fetch user with role information
            user = await strapi.entityService.findOne('plugin::users-permissions.user', decoded.id, {
              populate: ['role']
            });
            
            if (user && !user.blocked) {
              ctx.state.user = user;
              strapi.log.info(`👤 User authentication successful: ${user.email || user.username}`);
            }
          }
        } catch (jwtError) {
          strapi.log.debug('JWT token verification failed:', jwtError.message);
        }
      }

      // If we have a user, check their permissions
      if (user) {
        // Check if user is admin (using isAdmin field)
        if (user.isAdmin === true) {
          strapi.log.info('👑 Admin user detected - granting full access');
          ctx.state.isAdmin = true;
          ctx.state.hasFullAccess = true;
          return await next();
        }

        // Regular user - apply user filtering
        strapi.log.info('👤 Regular user detected - applying user filtering');
        ctx.state.isRegularUser = true;
        ctx.state.hasFullAccess = false;
        
        // Add user filter to query parameters for GET requests
        if (ctx.method === 'GET' && ctx.url.startsWith('/api/')) {
          // Apply user filtering by adding user ID to filters
          if (!ctx.query.filters) {
            ctx.query.filters = {};
          }

          let userFilter = {};

          // Check if this is an attendee endpoint
          if (ctx.url.includes('/attendees')) {
            // For attendees, filter by related order, subscription, or patron user
            userFilter = {
              $or: [
                { order: { user: { id: { $eq: user.id } } } },
                { subscription: { user: { id: { $eq: user.id } } } },
                { patron: { user: { id: { $eq: user.id } } } }
              ]
            };
          } else {
            // For other content types, assume they have a direct 'user' relation field
            userFilter = { user: { id: { $eq: user.id } } };
          }
          
          // Merge with existing filters
          if (typeof ctx.query.filters === 'object') {
            ctx.query.filters = {
              ...ctx.query.filters,
              ...userFilter
            };
          } else {
            ctx.query.filters = userFilter;
          }
          
          strapi.log.debug(`Applied user filter for user ID: ${user.id} on ${ctx.url}`);
        }

        // For POST/PUT/PATCH requests, we'll add the user to the request body
        if (['POST', 'PUT', 'PATCH'].includes(ctx.method) && ctx.request.body) {
          if (!ctx.request.body.data) {
            ctx.request.body.data = {};
          }
          
          // Ensure the user is set on create/update operations
          ctx.request.body.data.user = user.id;
          strapi.log.debug(`Added user ID ${user.id} to request data`);
        }

        return await next();
      }

      // No valid authentication found
      strapi.log.warn('❌ No valid authentication found');
      return ctx.unauthorized('Authentication required. Please provide a valid API token or user JWT token.');

    } catch (error) {
      strapi.log.error('Auth Access Control Middleware Error:', error);
      return ctx.internalServerError('Authentication verification failed');
    }
  };
};
