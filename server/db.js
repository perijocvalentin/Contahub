import pg from 'pg';

const { Pool } = pg;

const sslRequired = process.env.PGSSLMODE === 'require';
export const hasDbConfig = Boolean(process.env.DATABASE_URL);

export const pool = hasDbConfig
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: sslRequired ? { rejectUnauthorized: false } : false,
    })
  : null;

export async function ping() {
  if (!pool) {
    throw new Error('DATABASE_URL missing');
  }
  const res = await pool.query('SELECT 1 AS ok');
  return res.rows[0]?.ok === 1;
}