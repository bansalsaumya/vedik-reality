import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDb } from '../db.js';
import { getJwtSecret } from '../middleware/auth.js';

const router = express.Router();

// Admin Login (strictly against admin_users table, zero master/bootstrap bypasses)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const secret = getJwtSecret();
    if (!secret) {
      return res.status(500).json({ error: 'Server authentication is not configured (missing JWT_SECRET).' });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password).trim();

    const db = await getDb();
    const admin = await db.get('SELECT * FROM admin_users WHERE LOWER(email) = LOWER(?)', [cleanEmail]);

    if (!admin) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    const isMatch = await bcrypt.compare(cleanPassword, admin.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email, name: admin.name },
      secret,
      { expiresIn: '7d' }
    );

    return res.json({
      message: 'Login successful',
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name
      }
    });
  } catch (error) {
    console.error('Auth Login Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Verify Token
router.get('/me', async (req, res) => {
  const secret = getJwtSecret();
  if (!secret) {
    return res.status(500).json({ error: 'Server authentication is not configured (missing JWT_SECRET).' });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, secret);
    res.json({ admin: decoded });
  } catch (err) {
    res.status(401).json({ error: 'Token invalid' });
  }
});

export default router;
