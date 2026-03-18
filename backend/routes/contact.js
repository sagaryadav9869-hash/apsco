// Contact Routes
import { Router } from 'express';
import { submitContact, getContacts } from '../controllers/contactController.js';
import { authenticate } from '../middleware/auth.js';
import { authorize }    from '../middleware/role.js';

const router = Router();

// Public — anyone can submit a contact form
router.post('/', submitContact);

// Protected — executive / admin can view submissions
router.get('/', authenticate, authorize('executive', 'admin'), getContacts);

export default router;
