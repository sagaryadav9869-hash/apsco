// ─────────────────────────────────────────────────────────────────────────────
//  Users Controller
// ─────────────────────────────────────────────────────────────────────────────
import pool from '../config/db.js';

/**
 * GET /api/users  (executive / admin)
 * Returns list of all users (without password hash).
 */
export async function getAllUsers(req, res, next) {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC'
    );
    return res.json({ users: rows });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/users/:id  (self or executive / admin)
 */
export async function getUserById(req, res, next) {
  try {
    const { id } = req.params;

    // Employees may only view their own profile
    if (req.user.role === 'employee' && req.user.id !== id) {
      return res.status(403).json({ message: 'Access denied.' });
    }

    const [rows] = await pool.query(
      'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'User not found.' });
    return res.json({ user: rows[0] });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/users/:id  (self or admin)
 * Update name / phone of a user.
 */
export async function updateUser(req, res, next) {
  try {
    const { id } = req.params;

    if (req.user.role === 'employee' && req.user.id !== id) {
      return res.status(403).json({ message: 'Access denied.' });
    }

    const { name, phone } = req.body;
    await pool.query('UPDATE users SET name = ?, phone = ? WHERE id = ?', [name, phone, id]);
    return res.json({ message: 'Profile updated successfully.' });
  } catch (error) {
    next(error);
  }
}
