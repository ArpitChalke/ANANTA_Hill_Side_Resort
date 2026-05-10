import express from 'express';
import XLSX from 'xlsx';
import { execute, getOne, query, withTransaction } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

const ROOMS = new Set(['', 'deluxe', 'premium']);
const DINING = new Set(['none', 'dinner', 'lunch']);

function validateSubmit(body) {
  const booking_name = String(body.booking_name || '').trim();
  const phone_number = String(body.phone_number || '').trim();
  const check_in = String(body.check_in || '');
  const check_out = String(body.check_out || '');
  const guests = Number(body.guests);
  let room_preference = String(body.room_preference ?? body.room ?? '');
  let dining = String(body.dining || 'none');
  const notes = String(body.notes || '');

  if (!booking_name) throw new Error('Booking name is required');
  if (!phone_number) throw new Error('Phone number is required');
  if (!check_in || !check_out) throw new Error('Check-in and check-out are required');
  if (!Number.isFinite(guests) || guests < 1 || guests > 30) {
    throw new Error('Invalid guest count');
  }
  if (!ROOMS.has(room_preference)) room_preference = '';
  if (!DINING.has(dining)) dining = 'none';

  return {
    booking_name,
    phone_number,
    check_in,
    check_out,
    guests,
    room_preference,
    dining,
    notes,
  };
}

router.post('/submit', async (req, res) => {
  try {
    const row = validateSubmit(req.body);
    const clientIp =
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      '';
    const userAgent = String(req.headers['user-agent'] || '');

    const id = await withTransaction(async (connection) => {
      const [reservationResult] = await connection.execute(
        `INSERT INTO reservations (
          booking_name, phone_number, check_in, check_out, guests,
          room_preference, dining, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          row.booking_name,
          row.phone_number,
          row.check_in,
          row.check_out,
          row.guests,
          row.room_preference,
          row.dining,
          row.notes,
        ]
      );

      const reservations_row_id = Number(reservationResult.insertId);
      const snapshot = {
        ...row,
        reservations_row_id,
        submitted_via: 'website',
      };

      await connection.execute(
        `INSERT INTO reservation_submissions_audit (
          client_ip, user_agent, payload_json, reservations_row_id
        ) VALUES (?, ?, ?, ?)`,
        [clientIp, userAgent, JSON.stringify(snapshot), reservations_row_id]
      );

      return reservations_row_id;
    });

    const saved = await getOne('SELECT * FROM reservations WHERE id = ?', [id]);
    res.status(201).json({
      ok: true,
      id: saved.id,
      reservation: saved,
    });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get('/export/excel', requireAuth, async (_req, res) => {
  try {
    const rows = await query(
      `SELECT id, booking_name, phone_number, check_in, check_out, guests,
              room_preference, dining, notes, created_at, updated_at
       FROM reservations ORDER BY id ASC`
    );

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reservations');

    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="ananta-reservations.xlsx"'
    );
    res.send(Buffer.from(buf));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/', requireAuth, async (_req, res) => {
  try {
    const rows = await query('SELECT * FROM reservations ORDER BY id DESC');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const row = await getOne('SELECT * FROM reservations WHERE id = ?', [id]);
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await getOne('SELECT * FROM reservations WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Not found' });

    const merged = validateSubmit({
      booking_name: req.body.booking_name ?? existing.booking_name,
      phone_number: req.body.phone_number ?? existing.phone_number,
      check_in: req.body.check_in ?? existing.check_in,
      check_out: req.body.check_out ?? existing.check_out,
      guests: req.body.guests ?? existing.guests,
      room_preference: req.body.room_preference ?? existing.room_preference,
      dining: req.body.dining ?? existing.dining,
      notes: req.body.notes !== undefined ? req.body.notes : existing.notes,
    });

    await execute(
      `UPDATE reservations SET
        booking_name = ?, phone_number = ?, check_in = ?, check_out = ?, guests = ?,
        room_preference = ?, dining = ?, notes = ?
       WHERE id = ?`,
      [
        merged.booking_name,
        merged.phone_number,
        merged.check_in,
        merged.check_out,
        merged.guests,
        merged.room_preference,
        merged.dining,
        merged.notes,
        id,
      ]
    );

    const row = await getOne('SELECT * FROM reservations WHERE id = ?', [id]);
    res.json(row);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const result = await execute('DELETE FROM reservations WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
