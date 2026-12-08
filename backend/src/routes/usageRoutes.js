import { Router } from 'express';
import { getUsageSummary } from '../controllers/usageController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { generalLimiter } from '../middlewares/rateLimiter.js';

const router = Router();
router.get('/summary', authMiddleware, generalLimiter, getUsageSummary);

export default router;
