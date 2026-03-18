// ─────────────────────────────────────────────────────────────────────────────
//  APSCO Industries — Express App Configuration
// ─────────────────────────────────────────────────────────────────────────────
import express from 'express';
import cors from 'cors';

// Route imports
import authRoutes       from './routes/auth.js';
import userRoutes       from './routes/users.js';
import attendanceRoutes from './routes/attendance.js';
import taskRoutes       from './routes/tasks.js';
import contactRoutes    from './routes/contact.js';

// Middleware imports
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// ── CORS ──────────────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// ── Body parsing ──────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── API Routes ─────────────────────────────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api/users',      userRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/tasks',      taskRoutes);
app.use('/api/contact',    contactRoutes);

// ── 404 handler ────────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ── Global error handler ───────────────────────────────────────────────────────
app.use(errorHandler);

export default app;
