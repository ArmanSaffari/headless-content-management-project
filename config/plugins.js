const resetPasswordTemplate = require('./email-templates/reset-password');

module.exports = ( {env} ) => ({
  i18n: {
    locales: ['en', 'fr-CA'],
    defaultLocale: 'en',
  },
  email: {
    config: {
      provider: 'nodemailer',
      providerOptions: {
        host: env('SMTP_HOST', 'smtp.office365.com'),
        port: env('SMTP_PORT', 587),
        auth: {
          user: env('SMTP_USERNAME'),
          pass: env('SMTP_PASSWORD'),
        },
        // Additional options
        secure: false, // true for 465, false for other ports
      },
      settings: {
        defaultFrom: env('DEFAULT_FROM_EMAIL'),
        defaultReplyTo: env('DEFAULT_REPLY_TO_EMAIL'),
      },
    },
  },
  'users-permissions': {
    config: {
      email: {
        resetPassword: {
          from: env('DEFAULT_FROM_EMAIL'),
          replyTo: env('DEFAULT_REPLY_TO_EMAIL'),
          emailTemplate: resetPasswordTemplate,
        },
        emailConfirmation: {
          from: env('DEFAULT_FROM_EMAIL'),
          replyTo: env('DEFAULT_REPLY_TO_EMAIL'),
        },
      },
    },
  },
});
