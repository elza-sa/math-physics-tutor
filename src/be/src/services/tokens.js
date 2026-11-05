const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const config = require('../config');

const ALGORITHMS = ['HS256'];

function verify(token, type) {
  try {
    const claims = jwt.verify(token, config.sessionSecret, { algorithms: ALGORITHMS });
    return claims.typ === type ? claims : null;
  } catch {
    return null;
  }
}

// Session cookie value: stateless signed token, the user is reloaded from the database on every request.
const signSession = (userId) =>
  jwt.sign({ typ: 'session', sub: String(userId) }, config.sessionSecret, {
    algorithm: 'HS256',
    expiresIn: config.sessionTtlSeconds,
  });

const verifySession = (token) => verify(token, 'session');

// Binds a reset token to the current password hash, so it invalidates once the password changes.
const fingerprint = (passwordHash) => crypto.createHash('sha256').update(passwordHash).digest('hex').slice(0, 16);

const signReset = (userId, passwordHash) =>
  jwt.sign({ typ: 'reset', sub: String(userId), fp: fingerprint(passwordHash) }, config.sessionSecret, {
    algorithm: 'HS256',
    expiresIn: config.resetTokenTtlSeconds,
  });

const verifyReset = (token) => verify(token, 'reset');

module.exports = { signSession, verifySession, signReset, verifyReset, fingerprint };

