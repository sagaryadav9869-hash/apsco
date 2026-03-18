// ─────────────────────────────────────────────────────────────────────────────
//  Tasks Controller
// ─────────────────────────────────────────────────────────────────────────────
import { v4 as uuidv4 } from 'uuid';
import pool              from '../config/db.js';

const VALID_STATUSES   = ['pending', 'in_progress', 'completed'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

/**
 * POST /api/tasks  (executive / admin)
 * Assign a new task to an employee.
 */
export async function createTask(req, res, next) {
  try {
    const { title, description, site_location, deadline, priority = 'medium', assigned_to } = req.body;

    if (!title || !assigned_to) {
      return res.status(400).json({ message: 'Title and assigned_to are required.' });
    }
    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ message: 'Invalid priority.' });
    }

    // Verify assignee exists
    const [emp] = await pool.query('SELECT id, name FROM users WHERE id = ?', [assigned_to]);
    if (emp.length === 0) return res.status(404).json({ message: 'Employee not found.' });

    const id = uuidv4();
    await pool.query(
      `INSERT INTO tasks
         (id, title, description, site_location, deadline, priority, status, assigned_to, assigned_by)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
      [id, title, description || null, site_location || null, deadline || null, priority, assigned_to, req.user.id]
    );


    return res.status(201).json({ message: 'Task assigned successfully.', taskId: id });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/tasks  (employee → own tasks | executive/admin → all)
 * Query params: status, priority, assignedTo, assignedBy
 */
export async function getTasks(req, res, next) {
  try {
    const { status, priority, assignedTo } = req.query;

    let sql = `SELECT t.*,
                 u1.name AS assigned_to_name,
                 u2.name AS assigned_by_name
               FROM tasks t
               JOIN users u1 ON u1.id = t.assigned_to
               JOIN users u2 ON u2.id = t.assigned_by
               WHERE 1=1`;
    const args = [];

    if (req.user.role === 'employee') {
      sql += ' AND t.assigned_to = ?';
      args.push(req.user.id);
    } else if (assignedTo) {
      sql += ' AND t.assigned_to = ?';
      args.push(assignedTo);
    }

    if (status)   { sql += ' AND t.status = ?';   args.push(status);   }
    if (priority) { sql += ' AND t.priority = ?'; args.push(priority); }

    sql += ' ORDER BY t.created_at DESC';

    const [rows] = await pool.query(sql, args);
    return res.json({ tasks: rows });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/tasks/:id
 */
export async function getTaskById(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT t.*,
         u1.name AS assigned_to_name,
         u2.name AS assigned_by_name
       FROM tasks t
       JOIN users u1 ON u1.id = t.assigned_to
       JOIN users u2 ON u2.id = t.assigned_by
       WHERE t.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Task not found.' });

    const task = rows[0];
    // Employees may only see their own tasks
    if (req.user.role === 'employee' && task.assigned_to !== req.user.id) {
      return res.status(403).json({ message: 'Access denied.' });
    }
    return res.json({ task });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/tasks/:id
 * Employee: can only update status.
 * Executive/Admin: can update all fields.
 */
export async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ message: 'Task not found.' });

    const task = existing[0];

    if (req.user.role === 'employee') {
      if (task.assigned_to !== req.user.id) {
        return res.status(403).json({ message: 'Access denied.' });
      }
      const { status } = req.body;
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid status.' });
      }
      await pool.query('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
      return res.json({ message: 'Task status updated.' });
    }

    // Executive / Admin — full update
    const {
      title = task.title,
      description = task.description,
      site_location = task.site_location,
      deadline = task.deadline,
      priority = task.priority,
      status   = task.status,
      assigned_to = task.assigned_to,
    } = req.body;

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid status.' });
    }
    if (priority && !VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ message: 'Invalid priority.' });
    }

    await pool.query(
      `UPDATE tasks SET title=?, description=?, site_location=?, deadline=?,
         priority=?, status=?, assigned_to=? WHERE id=?`,
      [title, description, site_location, deadline, priority, status, assigned_to, id]
    );
    return res.json({ message: 'Task updated successfully.' });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/tasks/:id  (executive / admin)
 */
export async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM tasks WHERE id = ?', [id]);
    return res.json({ message: 'Task deleted.' });
  } catch (error) {
    next(error);
  }
}
