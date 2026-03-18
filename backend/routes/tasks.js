// Task Routes
import { Router } from 'express';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { authenticate } from '../middleware/auth.js';
import { authorize }    from '../middleware/role.js';

const router = Router();

router.post('/', authenticate, authorize('executive', 'admin'), createTask);
router.get('/',  authenticate, getTasks);
router.get('/:id', authenticate, getTaskById);
router.put('/:id', authenticate, updateTask);
router.delete('/:id', authenticate, authorize('executive', 'admin'), deleteTask);

export default router;
