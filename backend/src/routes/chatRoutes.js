import { Router } from 'express';
import {
  getConversations,
  createConversation,
  getMessages,
  renameConversation,
  deleteConversation,
  togglePin,
  getAvailableModels,
  lockConversation,
  unlockConversation,
  forgotPin,
  verifyOtp,
  resetPin,
  removeLock,
} from '../controllers/chatController.js';
import { authMiddleware, optionalAuthMiddleware } from '../middlewares/authMiddleware.js';
import { generalLimiter } from '../middlewares/rateLimiter.js';

const router = Router();

router.use(generalLimiter);

router.get('/models', optionalAuthMiddleware, getAvailableModels);
router.get('/', optionalAuthMiddleware, getConversations);
router.post('/', optionalAuthMiddleware, createConversation);
router.get('/:conversationId/messages', optionalAuthMiddleware, getMessages);
router.patch('/:id', optionalAuthMiddleware, renameConversation);
router.patch('/:id/pin', optionalAuthMiddleware, togglePin);
router.delete('/:id', optionalAuthMiddleware, deleteConversation);

// Chat Lock / Private Chat endpoints
router.post('/:id/lock', authMiddleware, lockConversation);
router.post('/:id/unlock', authMiddleware, unlockConversation);
router.post('/:id/forgot-pin', authMiddleware, forgotPin);
router.post('/:id/verify-otp', authMiddleware, verifyOtp);
router.post('/:id/reset-pin', authMiddleware, resetPin);
router.delete('/:id/lock', authMiddleware, removeLock);

export default router;

