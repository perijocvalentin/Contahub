import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pool, ping } from './db.js';

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 3001;
const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
});

app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    const ok = await ping();
    res.json({ status: 'ok', db: ok ? 'up' : 'unknown' });
  } catch (err) {
    res.status(500).json({ status: 'error', db: 'down', message: err?.message || 'unknown error' });
  }
});

app.get('/api/version', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT version()');
    res.json({ version: rows[0]?.version });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// Basic transactions endpoint: tries DB, falls back to demo data
app.get('/api/transactions', async (req, res) => {
  const demo = [
    { id: 1, description: 'Invoice #1024', amount: 420.5, currency: 'USD', created_at: '2025-01-05T10:15:00Z' },
    { id: 2, description: 'Subscription: Cloud Storage', amount: -19.99, currency: 'USD', created_at: '2025-01-03T08:00:00Z' },
    { id: 3, description: 'Payment Received', amount: 2500, currency: 'USD', created_at: '2024-12-29T16:45:00Z' },
    { id: 4, description: 'Office Supplies', amount: -75.2, currency: 'USD', created_at: '2024-12-28T14:20:00Z' },
    { id: 5, description: 'Tax prepayment', amount: -310, currency: 'USD', created_at: '2024-12-27T09:30:00Z' },
  ];

  try {
    const { rows } = await pool.query(
      'SELECT id, description, amount, created_at FROM transactions ORDER BY created_at DESC LIMIT 5'
    );
    res.json({ source: 'db', items: rows });
  } catch (err) {
    // Fallback to demo if DB not configured or table missing
    res.json({ source: 'demo', items: demo });
  }
});

app.post('/api/transactions', async (req, res) => {
  const { description, amount, currency = 'USD', created_at } = req.body || {};
  if (typeof description !== 'string' || typeof amount !== 'number') {
    return res.status(400).json({ error: 'invalid payload' });
  }
  const createdAt = created_at || new Date().toISOString();
  try {
    const { rows } = await pool.query(
      'INSERT INTO transactions(description, amount, created_at) VALUES($1, $2, $3) RETURNING id, description, amount, created_at',
      [description, amount, createdAt]
    );
    const item = rows[0];
    res.json({ source: 'db', item });
  } catch (err) {
    const item = { id: Date.now(), description, amount, currency, created_at: createdAt };
    res.json({ source: 'demo', item, message: 'not persisted' });
  }
});

console.log(`Starting API server on port ${port} (cors: ${corsOrigin})`);
app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
