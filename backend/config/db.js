// ─────────────────────────────────────────────────────────────────────────────
//  SQLite Database — zero-config, file-based, mysql2-compatible async wrapper
//  Database file: backend/apsco.db  (auto-created on first run)
// ─────────────────────────────────────────────────────────────────────────────
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH   = join(__dirname, '..', process.env.DB_PATH || 'apsco.db');

const db = new Database(DB_PATH);

// Enable WAL mode for better concurrent read performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ── Auto-initialize tables ─────────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id            TEXT NOT NULL PRIMARY KEY,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    phone         TEXT,
    role          TEXT NOT NULL DEFAULT 'employee'
                    CHECK(role IN ('employee','executive','admin')),
    created_at    TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id          TEXT NOT NULL PRIMARY KEY,
    user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date        TEXT NOT NULL,
    check_in    TEXT,
    check_out   TEXT,
    total_hours REAL,
    created_at  TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, date)
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id            TEXT NOT NULL PRIMARY KEY,
    title         TEXT NOT NULL,
    description   TEXT,
    site_location TEXT,
    deadline      TEXT,
    priority      TEXT NOT NULL DEFAULT 'medium'
                    CHECK(priority IN ('low','medium','high')),
    status        TEXT NOT NULL DEFAULT 'pending'
                    CHECK(status IN ('pending','in_progress','completed')),
    assigned_to   TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    assigned_by   TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at    TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id           TEXT NOT NULL PRIMARY KEY,
    name         TEXT NOT NULL,
    email        TEXT NOT NULL,
    phone        TEXT,
    company_name TEXT,
    message      TEXT NOT NULL,
    created_at   TEXT NOT NULL DEFAULT (datetime('now'))
  );

  -- Seed: Default Admin (password: Admin@123)
  INSERT OR IGNORE INTO users (id, name, email, password_hash, role)
  VALUES (
    '00000000-0000-0000-0000-000000000001',
    'Admin',
    'admin@apscoindustries.com',
    '$2b$12$aZvOmi.lFgRmrHmnpS/BlOstRKGkyGKcukp4YU7D6N2vbA4Np2wqi',
    'admin'
  );

  -- Seed: Demo Executive (password: Executive@123)
  INSERT OR IGNORE INTO users (id, name, email, password_hash, phone, role)
  VALUES (
    '00000000-0000-0000-0000-000000000002',
    'Premchand Yadav',
    'manager@apscoindustries.com',
    '$2b$12$E.hmDRiTWS.LrPLFoGw.0Ode9.DgaoS7LuhP7LYiWskdcwKCndPZC',
    '+91 98204 73583',
    'executive'
  );

  -- Seed: Demo Employee (password: Employee@123)
  INSERT OR IGNORE INTO users (id, name, email, password_hash, phone, role)
  VALUES (
    '00000000-0000-0000-0000-000000000003',
    'Rahul Sharma',
    'rahul.sharma@apscoindustries.com',
    '$2b$12$wYGe7qffzCFCtZzu1/HEwe2i8P/MX0D02ZrIRefjE27kcVCYr5FdW',
    '+91 98765 43210',
    'employee'
  );
`);

console.log(`✅  SQLite database ready at: ${DB_PATH}`);

// ── mysql2-compatible async pool shim ─────────────────────────────────────────
// Controllers use: const [rows] = await pool.query(sql, params)
// For SELECT → [rows]        where rows is an array of objects
// For other  → [result]      where result = { affectedRows, insertId }
const pool = {
  query(sql, params = []) {
    try {
      const stmt    = db.prepare(sql);
      const trimmed = sql.trimStart().toUpperCase();

      if (
        trimmed.startsWith('SELECT') ||
        trimmed.startsWith('WITH')   ||
        trimmed.startsWith('PRAGMA')
      ) {
        const rows = stmt.all(...params);
        return Promise.resolve([rows]);
      } else {
        const info = stmt.run(...params);
        return Promise.resolve([{ affectedRows: info.changes, insertId: info.lastInsertRowid }]);
      }
    } catch (err) {
      return Promise.reject(err);
    }
  },
};

export default pool;
