import { Router } from 'express';
import { getSubscription, changePlan } from '../controllers/subscriptionController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', authMiddleware, getSubscription);
router.post('/change-plan', authMiddleware, changePlan);

export default router;
