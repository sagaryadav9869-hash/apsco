// ─────────────────────────────────────────────────────────────────────────────
//  Auth Controller — register & login
// ─────────────────────────────────────────────────────────────────────────────
import bcrypt from 'bcryptjs';
import jwt    from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import pool   from '../config/db.js';

/**
 * POST /api/auth/register
 * Body: { name, email, password, phone, role }
 */
export async function register(req, res, next) {
  try {
    const { name, email, password, phone, role = 'employee' } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }

    const allowedRoles = ['employee', 'executive', 'admin'];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: 'Invalid role.' });
    }

    // Check duplicate email
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const id            = uuidv4();
    const password_hash = await bcrypt.hash(password, 12);

    await pool.query(
      'INSERT INTO users (id, name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
      [id, name, email, password_hash, phone || null, role]
    );

    const token = jwt.sign(
      { id, name, email, role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return res.status(201).json({
      message: 'User registered successfully.',
      token,
      user: { id, name, email, phone, role },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/auth/login
 * Body: { email, password }
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const [rows] = await pool.query(
      'SELECT id, name, email, password_hash, phone, role FROM users WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return res.json({
      message: 'Login successful.',
      token,
      user: {
        id   : user.id,
        name : user.name,
        email: user.email,
        phone: user.phone,
        role : user.role,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/auth/me  (protected)
 * Returns the currently authenticated user's profile.
 */
export async function getMe(req, res, next) {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'User not found.' });
    return res.json({ user: rows[0] });
  } catch (error) {
    next(error);
  }
}
