const { query } = require('../db');
const { verifySession } = require('../services/tokens');
const { unauthorized, forbidden } = require('../errors');

const USER_COLS = 'user_id, username, email, role, plan, ai_questions_used, subscription_expires_at, created_at, updated_at';

// Loads req.user from the session cookie (null when not signed in or user no longer exists).
async function loadUser(req, res, next) {
  req.user = null;
  const token = req.cookies?.sid;
  const claims = token ? verifySession(token) : null;
  if (claims) {
    const { rows } = await query(`SELECT ${USER_COLS} FROM users WHERE user_id = $1`, [claims.sub]);
    req.user = rows[0] ?? null;
  }
  next();
}

function requireAuth(req, res, next) {
  next(req.user ? undefined : unauthorized());
}

function requireInstructor(req, res, next) {
  if (!req.user) return next(unauthorized());
  return next(req.user.role === 'teacher' || req.user.role === 'admin' ? undefined : forbidden());
}

function requireAdmin(req, res, next) {
  if (!req.user) return next(unauthorized());
  return next(req.user.role === 'admin' ? undefined : forbidden());
}

module.exports = { loadUser, requireAuth, requireInstructor, requireAdmin, USER_COLS };

