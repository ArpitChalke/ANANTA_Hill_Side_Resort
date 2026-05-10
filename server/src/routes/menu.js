import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { execute, getOne, query } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, '../../uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safe = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    cb(null, safe);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype);
    if (!ok) return cb(new Error('Only image files'));
    return cb(null, true);
  },
});

function shapeDish(row) {
  if (!row) return null;
  return {
    ...row,
    price: Number(row.price),
  };
}

function shapePlan(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    highlights: Array.isArray(row.highlights_json)
      ? row.highlights_json
      : JSON.parse(row.highlights_json || '[]'),
    image: row.image,
    created_at: row.created_at,
  };
}

const router = express.Router();

router.get('/dishes', async (_req, res) => {
  try {
    const rows = await query('SELECT * FROM dishes ORDER BY id DESC');
    res.json(rows.map(shapeDish));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/dishes', requireAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';
    const result = await execute(
      `INSERT INTO dishes (name, description, price, category, image)
       VALUES (?, ?, ?, ?, ?)`,
      [name, description || '', Number(price), category || 'main', image]
    );
    const row = await getOne('SELECT * FROM dishes WHERE id = ?', [result.insertId]);
    res.status(201).json(shapeDish(row));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/dishes/:id', requireAuth, upload.single('image'), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await getOne('SELECT * FROM dishes WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Not found' });

    let image = existing.image;
    if (req.file) image = `/uploads/${req.file.filename}`;

    const name = req.body.name ?? existing.name;
    const description = req.body.description ?? existing.description;
    const price =
      req.body.price !== undefined ? Number(req.body.price) : Number(existing.price);
    const category = req.body.category ?? existing.category;

    await execute(
      `UPDATE dishes
       SET name = ?, description = ?, price = ?, category = ?, image = ?
       WHERE id = ?`,
      [name, description, price, category, image, id]
    );

    const row = await getOne('SELECT * FROM dishes WHERE id = ?', [id]);
    res.json(shapeDish(row));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/dishes/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await execute('DELETE FROM dishes WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get('/plans', async (_req, res) => {
  try {
    const rows = await query('SELECT * FROM dining_plans ORDER BY id DESC');
    res.json(rows.map(shapePlan));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/plans', requireAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, highlights } = req.body;
    let highlightsArr = [];
    if (highlights) {
      try {
        highlightsArr = JSON.parse(highlights);
      } catch {
        highlightsArr = String(highlights)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }
    const image = req.file ? `/uploads/${req.file.filename}` : '';
    const result = await execute(
      `INSERT INTO dining_plans (name, description, price, highlights_json, image)
       VALUES (?, ?, ?, ?, ?)`,
      [name, description || '', Number(price), JSON.stringify(highlightsArr), image]
    );
    const row = await getOne('SELECT * FROM dining_plans WHERE id = ?', [result.insertId]);
    res.status(201).json(shapePlan(row));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/plans/:id', requireAuth, upload.single('image'), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await getOne('SELECT * FROM dining_plans WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Not found' });

    let image = existing.image;
    if (req.file) image = `/uploads/${req.file.filename}`;

    const name = req.body.name ?? existing.name;
    const description = req.body.description ?? existing.description;
    const price =
      req.body.price !== undefined ? Number(req.body.price) : Number(existing.price);

    let highlightsJson = existing.highlights_json;
    if (req.body.highlights !== undefined) {
      try {
        highlightsJson = JSON.stringify(JSON.parse(req.body.highlights));
      } catch {
        highlightsJson = JSON.stringify(
          String(req.body.highlights)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        );
      }
    }

    await execute(
      `UPDATE dining_plans
       SET name = ?, description = ?, price = ?, highlights_json = ?, image = ?
       WHERE id = ?`,
      [name, description, price, highlightsJson, image, id]
    );

    const row = await getOne('SELECT * FROM dining_plans WHERE id = ?', [id]);
    res.json(shapePlan(row));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/plans/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await execute('DELETE FROM dining_plans WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
