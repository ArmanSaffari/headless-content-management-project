module.exports = {
  subject: 'Reset your password',
  text: `
    <h1>Reset your password</h1>
    <p>Hello!</p>
    <p>You requested a password reset for your account.</p>
    <p>Please click the link below to reset your password:</p>
    <p><a href="<%= URL %>?code=<%= TOKEN %>">Reset password</a></p>
    <p>This link will expire in 1 hour.</p>
    <p>If you didn't request this password reset, please ignore this email.</p>
    <p>Best regards,<br>Your Team</p>
  `,
  html: `
    <h1>Reset your password</h1>
    <p>Hello!</p>
    <p>You requested a password reset for your account.</p>
    <p>Please click the link below to reset your password:</p>
    <p><a href="<%= URL %>?code=<%= TOKEN %>">Reset password</a></p>
    <p>This link will expire in 1 hour.</p>
    <p>If you didn't request this password reset, please ignore this email.</p>
    <p>Best regards,<br>Your Team</p>
  `,
};
