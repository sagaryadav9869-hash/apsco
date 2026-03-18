// ─────────────────────────────────────────────────────────────────────────────
//  Contact Controller
// ─────────────────────────────────────────────────────────────────────────────
import { v4 as uuidv4 } from 'uuid';
import pool              from '../config/db.js';

/**
 * POST /api/contact
 * Public endpoint — no authentication required.
 * Body: { name, email, phone, company_name, message }
 */
export async function submitContact(req, res, next) {
  try {
    const { name, email, phone, company_name, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email and message are required.' });
    }

    const id = uuidv4();
    await pool.query(
      'INSERT INTO contact_messages (id, name, email, phone, company_name, message) VALUES (?, ?, ?, ?, ?, ?)',
      [id, name, email, phone || null, company_name || null, message]
    );

    return res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! We will get back to you shortly.',
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/contact  (executive / admin)
 * Returns all contact form submissions.
 */
export async function getContacts(req, res, next) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM contact_messages ORDER BY created_at DESC'
    );
    return res.json({ contacts: rows });
  } catch (error) {
    next(error);
  }
}
