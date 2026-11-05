const config = require('../config');

// Stand-in for an email service: the reset link is written to the log (development).
async function sendPasswordReset(email, token) {
  const link = `${config.frontendUrl}/reset_password.html?token=${encodeURIComponent(token)}`;
  console.log(`[mail] password reset for ${email}: ${link}`);
}

module.exports = { sendPasswordReset };

