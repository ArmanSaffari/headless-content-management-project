/**
 * Get Me Function
 * 
 * This function fetches the user from users-permissions plugin
 * and populates patron and subscription relations.
 */

const getUserActiveSubscriptions = require('./getUserActiveSubscriptions');

async function getMe(ctx, strapi) {
  try {
    // Get the authenticated user from context
    const user = ctx.state.user;

    if (!user) {
      return ctx.unauthorized('User authentication required');
    }

    // Fetch the user with populated relations using documents endpoint
    const userData = await strapi.documents('plugin::users-permissions.user').findOne({
      documentId: user.documentId,
      populate: ["patron"]
    });

    if (!userData) {
      return ctx.notFound('User not found');
    }

    // Fetch active subscriptions for the user
    const activeSubscriptions = await getUserActiveSubscriptions(
      { user_documentId: user.documentId }, 
      strapi
    );

    // Add subscriptions to userData
    userData.subscriptions = activeSubscriptions;
    
    return ctx.send({
      data: userData
    });

  } catch (error) {
    strapi.log.error('Error in getMe function:', error);
    return ctx.internalServerError('An error occurred while fetching user data');
  }
}

module.exports = getMe;

