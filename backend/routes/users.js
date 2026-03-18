// Users Routes
import { Router } from 'express';
import { getAllUsers, getUserById, updateUser } from '../controllers/userController.js';
import { authenticate } from '../middleware/auth.js';
import { authorize }    from '../middleware/role.js';

const router = Router();

router.get('/',    authenticate, authorize('executive', 'admin'), getAllUsers);
router.get('/:id', authenticate, getUserById);
router.put('/:id', authenticate, updateUser);

export default router;
