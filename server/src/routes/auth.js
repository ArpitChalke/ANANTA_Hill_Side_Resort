import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { password } = req.body || {};
  const adminPassword = process.env.ADMIN_PASSWORD || 'ananta-admin';
  const hash = process.env.ADMIN_PASSWORD_HASH;

  let ok = false;
  if (hash) {
    ok = await bcrypt.compare(password || '', hash);
  } else {
    ok = password === adminPassword;
  }

  if (!ok) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const secret = process.env.JWT_SECRET || 'dev-secret-change-me';
  const token = jwt.sign({ role: 'admin' }, secret, { expiresIn: '7d' });
  res.json({ token });
});

export default router;
