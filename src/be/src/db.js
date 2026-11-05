const { Pool, types } = require('pg');
const config = require('./config');

// NUMERIC columns (scores, decimals) are returned as numbers, not strings.
types.setTypeParser(types.builtins.NUMERIC, (value) => parseFloat(value));

const pool = new Pool(config.db);
pool.on('error', (error) => console.error('Unexpected PostgreSQL client error:', error.message));

const query = (text, params) => pool.query(text, params);

async function transaction(work) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

module.exports = { pool, query, transaction };

