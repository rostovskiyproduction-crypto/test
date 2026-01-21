const express = require('express');
const { Pool } = require('pg');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error('Set DATABASE_URL in environment (postgres://user:pass@host:port/db)');
}

const pool = new Pool({ connectionString: DATABASE_URL });

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS scores (
      id SERIAL PRIMARY KEY,
      player TEXT NOT NULL,
      score INTEGER NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

app.post('/api/score', async (req, res) => {
  try {
    const { player, score } = req.body;
    if (!player || typeof score !== 'number') return res.status(400).json({ error: 'invalid' });
    await pool.query('INSERT INTO scores(player, score) VALUES($1, $2)', [player, score]);
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server_error' });
  }
});

app.get('/api/leaderboard', async (req, res) => {
  try {
    const limit = Math.min(100, parseInt(req.query.limit) || 20);
    const q = `SELECT player, MAX(score) AS score FROM scores GROUP BY player ORDER BY score DESC LIMIT $1`;
    const { rows } = await pool.query(q, [limit]);
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server_error' });
  }
});

// Serve frontend dist (if present)
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const port = process.env.PORT || 3001;
initDb().then(() => {
  app.listen(port, () => console.log(`Server listening on ${port}`));
}).catch(err => {
  console.error('Failed to initialize DB', err);
  process.exit(1);
});
