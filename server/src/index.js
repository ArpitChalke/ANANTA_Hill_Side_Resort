import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDb } from './db.js';
import menuRoutes from './routes/menu.js';
import authRoutes from './routes/auth.js';
import reservationRoutes from './routes/reservations.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsStatic = path.join(__dirname, '../uploads');

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const ADMIN_ORIGIN = process.env.ADMIN_ORIGIN || 'http://localhost:5174';

app.use(
  cors({
    origin: [CLIENT_ORIGIN, ADMIN_ORIGIN],
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

app.use('/uploads', express.static(uploadsStatic));

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/reservations', reservationRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, database: 'mysql' });
});

app.use((err, _req, res, _next) => {
  const status = err.status || (err.name === 'MulterError' ? 400 : 500);
  res.status(status).json({ error: err.message || 'Server error' });
});

async function start() {
  await initDb();

  app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error('Failed to start API:', error.message);
  process.exit(1);
});
