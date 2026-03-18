// Attendance Routes
import { Router } from 'express';
import {
  checkIn,
  checkOut,
  getAttendance,
  getTodayAttendance,
} from '../controllers/attendanceController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/checkin',  authenticate, checkIn);
router.post('/checkout', authenticate, checkOut);
router.get('/today',     authenticate, getTodayAttendance);
router.get('/',          authenticate, getAttendance);

export default router;
