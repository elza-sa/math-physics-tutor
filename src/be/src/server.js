const app = require('./app');
const config = require('./config');
const { pool, query } = require('./db');
const { seedDemoData } = require('./seed');

async function waitForDatabase(attempts = 15) {
  for (let i = 1; ; i += 1) {
    try {
      await query('SELECT 1');
      return;
    } catch (error) {
      if (i >= attempts) throw error;
      console.log(`Waiting for the database (${i}/${attempts}): ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}

async function main() {
  await waitForDatabase();
  if (config.seedDemoData) await seedDemoData();

  const server = app.listen(config.port, () =>
    console.log(`Math-Physics Tutor API listening on port ${config.port}`),
  );

  const shutdown = () => server.close(() => pool.end().then(() => process.exit(0)));
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

main().catch((error) => {
  console.error('Failed to start:', error);
  process.exit(1);
});

