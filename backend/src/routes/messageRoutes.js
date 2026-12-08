import { Router } from 'express';
import { streamMessage } from '../controllers/chatController.js';
import { optionalAuthMiddleware } from '../middlewares/authMiddleware.js';
import { messageLimiter } from '../middlewares/rateLimiter.js';
import { validateMessage } from '../middlewares/validate.js';

const router = Router();

// SSE streaming endpoint — supports auth + guest demo mode
router.post('/stream', optionalAuthMiddleware, messageLimiter, validateMessage, streamMessage);

export default router;

