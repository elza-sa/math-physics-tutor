const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { rateLimit } = require('express-rate-limit');
const config = require('./config');
const { query } = require('./db');
const { loadUser } = require('./middleware/auth');
const { ApiError, notFound, errorHandler } = require('./errors');

const app = express();

// Runs behind backend nginx reverse proxy which sets X-Forwarded-* headers
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: config.corsOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    maxAge: 600,
  }),
);
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

// Healthcheck endpoint
app.get('/health', async (req, res) => {
  await query('SELECT 1');
  res.json({ status: 'ok' });
});

// Brute-force protection for authentication endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => next(new ApiError(429, 'generic', 'Too many requests, try again later')),
});

app.use(loadUser);
app.use('/auth', authLimiter, require('./routes/auth'));
app.use(require('./routes/curriculum'));
app.use(require('./routes/exercises'));
app.use(require('./routes/progress'));
app.use(require('./routes/simulation'));
app.use(require('./routes/billing'));
app.use(require('./routes/assignments'));
app.use(require('./exam-tasks/examTasksRoutes'));
app.use(require('./routes/admin'));

app.use((req, res, next) => next(notFound()));
app.use(errorHandler);

module.exports = app;

