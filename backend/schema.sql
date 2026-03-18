-- ─────────────────────────────────────────────────────────────────────────────
--  APSCO Industries — MySQL Database Schema
--  Run this file once to initialize the database:
--    mysql -u root -p < schema.sql
-- ─────────────────────────────────────────────────────────────────────────────

CREATE DATABASE IF NOT EXISTS apsco_industries
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE apsco_industries;

-- ── Users ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            CHAR(36)     NOT NULL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone         VARCHAR(20),
  role          ENUM('employee', 'executive', 'admin') NOT NULL DEFAULT 'employee',
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_users_email (email),
  INDEX idx_users_role  (role)
) ENGINE=InnoDB;

-- ── Attendance ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS attendance (
  id          CHAR(36)  NOT NULL PRIMARY KEY,
  user_id     CHAR(36)  NOT NULL,
  date        DATE      NOT NULL,
  check_in    TIME,
  check_out   TIME,
  total_hours DECIMAL(5,2),
  created_at  DATETIME  NOT NULL DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY uq_attendance_user_date (user_id, date),
  INDEX idx_attendance_date (date)
) ENGINE=InnoDB;

-- ── Tasks ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tasks (
  id            CHAR(36)     NOT NULL PRIMARY KEY,
  title         VARCHAR(200) NOT NULL,
  description   TEXT,
  site_location VARCHAR(200),
  deadline      DATE,
  priority      ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
  status        ENUM('pending', 'in_progress', 'completed') NOT NULL DEFAULT 'pending',
  assigned_to   CHAR(36) NOT NULL,
  assigned_by   CHAR(36) NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_tasks_assigned_to (assigned_to),
  INDEX idx_tasks_status      (status)
) ENGINE=InnoDB;

-- ── Contact Messages ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_messages (
  id           CHAR(36)     NOT NULL PRIMARY KEY,
  name         VARCHAR(100) NOT NULL,
  email        VARCHAR(150) NOT NULL,
  phone        VARCHAR(20),
  company_name VARCHAR(150),
  message      TEXT         NOT NULL,
  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_contact_email (email)
) ENGINE=InnoDB;

-- ── Seed: Default Admin User ──────────────────────────────────────────────────
-- Password: Admin@123  (bcrypt hash — change after first login!)
INSERT IGNORE INTO users (id, name, email, password_hash, role)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Admin',
  'admin@apscoindustries.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeAIzuOHy.RaYzMxa',
  'admin'
);
