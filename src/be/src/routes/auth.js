const express = require('express');
const config = require('../config');
const { query } = require('../db');
const { requireAuth, USER_COLS } = require('../middleware/auth');
const { ApiError, badRequest, isUniqueViolation } = require('../errors');
const { parse, z, email, password, username, role } = require('../validation');
const { hashPassword, verifyPassword, verifyAgainstDummy } = require('../services/password');
const { signSession, signReset, verifyReset, fingerprint } = require('../services/tokens');
const { sendPasswordReset } = require('../services/mailer');

const router = express.Router();

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  secure: config.cookieSecure,
  path: '/',
};

const signUpSchema = z.object({
  email,
  username,
  password,
  role: role.optional().default('student'),
});

const signInSchema = z.object({
  email,
  password: z.string().min(1).max(200),
});

const forgotSchema = z.object({ email });
const resetSchema = z.object({ email, password, token: z.string().min(1) });

router.post('/sign-up', async (req, res) => {
  const body = parse(signUpSchema, req.body);
  const { rows: existing } = await query(
    'SELECT 1 FROM users WHERE lower(username) = lower($1) OR lower(email) = lower($2)',
    [body.username, body.email],
  );
  if (existing.length) throw new ApiError(409, 'user_exists', 'User already exists');

  try {
    const plan = body.role === 'teacher' || body.role === 'admin' ? 'pro' : 'free';
    const { rows } = await query(
      `INSERT INTO users (username, password, email, role, plan) VALUES ($1, $2, $3, $4, $5) RETURNING ${USER_COLS}`,
      [body.username, await hashPassword(body.password), body.email, body.role, plan],
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    if (isUniqueViolation(error)) throw new ApiError(409, 'user_exists', 'User already exists');
    throw error;
  }
});

router.post('/sign-in', async (req, res) => {
  const body = parse(signInSchema, req.body);
  const { rows } = await query(`SELECT ${USER_COLS}, password FROM users WHERE lower(email) = lower($1)`, [body.email]);
  const found = rows[0];
  const valid = found ? await verifyPassword(body.password, found.password) : (await verifyAgainstDummy(body.password), false);
  if (!valid) throw new ApiError(401, 'invalid_credentials', 'Invalid email or password');

  const { password: _hash, ...user } = found;
  res.cookie('sid', signSession(user.user_id), { ...COOKIE_OPTIONS, maxAge: config.sessionTtlSeconds * 1000 });
  res.json(user);
});

router.post('/sign-out', requireAuth, (req, res) => {
  res.clearCookie('sid', COOKIE_OPTIONS);
  res.status(204).end();
});

router.get('/me', requireAuth, (req, res) => {
  res.json(req.user);
});

router.post('/forgot-password', async (req, res) => {
  const body = parse(forgotSchema, req.body);
  const { rows } = await query('SELECT user_id, password FROM users WHERE lower(email) = lower($1)', [body.email]);
  if (rows[0]) await sendPasswordReset(body.email, signReset(rows[0].user_id, rows[0].password));
  res.status(204).end();
});

router.post('/reset-password', async (req, res) => {
  const body = parse(resetSchema, req.body);
  const claims = verifyReset(body.token);
  if (claims) {
    const { rows } = await query('SELECT user_id, password FROM users WHERE user_id = $1 AND lower(email) = lower($2)', [claims.sub, body.email]);
    const user = rows[0];
    if (user && fingerprint(user.password) === claims.fp) {
      await query('UPDATE users SET password = $1, updated_at = now() WHERE user_id = $2', [await hashPassword(body.password), user.user_id]);
    }
  }
  res.status(204).end();
});

module.exports = router;

