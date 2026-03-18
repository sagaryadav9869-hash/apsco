// ─────────────────────────────────────────────────────────────────────────────
//  Attendance Controller
// ─────────────────────────────────────────────────────────────────────────────
import { v4 as uuidv4 } from 'uuid';
import pool              from '../config/db.js';

/**
 * POST /api/attendance/checkin  (employee)
 * Creates an attendance record for today.
 */
export async function checkIn(req, res, next) {
  try {
    const userId = req.user.id;
    const today  = new Date().toISOString().slice(0, 10);   // YYYY-MM-DD
    const now    = new Date().toTimeString().slice(0, 8);    // HH:MM:SS

    // Prevent duplicate check-in for the same day
    const [existing] = await pool.query(
      'SELECT id FROM attendance WHERE user_id = ? AND date = ?',
      [userId, today]
    );
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Already checked in for today.' });
    }

    const id = uuidv4();
    await pool.query(
      'INSERT INTO attendance (id, user_id, date, check_in) VALUES (?, ?, ?, ?)',
      [id, userId, today, now]
    );

    return res.status(201).json({ message: 'Checked in successfully.', date: today, check_in: now });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/attendance/checkout  (employee)
 * Updates today's record with check-out time and computes total_hours.
 */
export async function checkOut(req, res, next) {
  try {
    const userId = req.user.id;
    const today  = new Date().toISOString().slice(0, 10);
    const now    = new Date().toTimeString().slice(0, 8);

    const [rows] = await pool.query(
      'SELECT id, check_in FROM attendance WHERE user_id = ? AND date = ?',
      [userId, today]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'No check-in record found for today.' });
    }
    if (rows[0].check_out) {
      return res.status(409).json({ message: 'Already checked out for today.' });
    }

    const checkInMs  = new Date(`${today}T${rows[0].check_in}`).getTime();
    const checkOutMs = new Date(`${today}T${now}`).getTime();
    const totalHours = ((checkOutMs - checkInMs) / 3_600_000).toFixed(2);

    await pool.query(
      'UPDATE attendance SET check_out = ?, total_hours = ? WHERE id = ?',
      [now, totalHours, rows[0].id]
    );

    return res.json({
      message   : 'Checked out successfully.',
      check_out : now,
      total_hours: parseFloat(totalHours),
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/attendance  (employee → own records | executive/admin → all)
 * Query params: userId, date, startDate, endDate
 */
export async function getAttendance(req, res, next) {
  try {
    const { userId, date, startDate, endDate } = req.query;

    let sql    = `SELECT a.*, u.name, u.email FROM attendance a
                  JOIN users u ON u.id = a.user_id WHERE 1=1`;
    const args = [];

    if (req.user.role === 'employee') {
      sql += ' AND a.user_id = ?';
      args.push(req.user.id);
    } else if (userId) {
      sql += ' AND a.user_id = ?';
      args.push(userId);
    }

    if (date) { sql += ' AND a.date = ?'; args.push(date); }
    if (startDate) { sql += ' AND a.date >= ?'; args.push(startDate); }
    if (endDate)   { sql += ' AND a.date <= ?'; args.push(endDate);   }

    sql += ' ORDER BY a.date DESC, a.check_in DESC';

    const [rows] = await pool.query(sql, args);
    return res.json({ attendance: rows });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/attendance/today  (employee — check today's status)
 */
export async function getTodayAttendance(req, res, next) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const [rows] = await pool.query(
      'SELECT * FROM attendance WHERE user_id = ? AND date = ?',
      [req.user.id, today]
    );
    return res.json({ record: rows[0] || null });
  } catch (error) {
    next(error);
  }
}
