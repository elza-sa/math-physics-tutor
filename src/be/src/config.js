const env = process.env;

const isProd = env.NODE_ENV === 'production';
const bool = (value, fallback) => (value === undefined || value === '' ? fallback : value === 'true');
const list = (value, fallback) => (value ? value.split(',').map((s) => s.trim()).filter(Boolean) : fallback);

if (isProd && !env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET must be set in production');
}

module.exports = {
  isProd,
  port: Number(env.PORT ?? 3000),
  db: {
    host: env.DB_HOST ?? 'localhost',
    port: Number(env.DB_PORT ?? 5432),
    database: env.DB_NAME ?? 'math_physics_tutor',
    user: env.DB_USER ?? 'tutor_user_app',
    password: env.DB_PASSWORD ?? 'tutor_user_pwd',
  },
  sessionSecret: env.SESSION_SECRET ?? 'dev-only-secret-change-me',
  sessionTtlSeconds: 7 * 24 * 3600,
  resetTokenTtlSeconds: 3600,
  cookieSecure: bool(env.COOKIE_SECURE, isProd),
  // Origins of the frontend allowed to call the API with credentials (CORS)
  corsOrigins: list(env.CORS_ORIGIN, ['http://localhost:8080']),
  frontendUrl: env.FRONTEND_URL ?? 'http://localhost:8080',
  // Development helpers: create demo data on an empty database
  seedDemoData: bool(env.SEED_DEMO_DATA, !isProd),
  rateLimitMax: Number(env.RATE_LIMIT_MAX ?? 100),
};

