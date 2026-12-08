import { Router } from 'express';
import {
  clearMemories,
  createMemory,
  deleteMemory,
  listMemories,
  updateMemory,
} from '../controllers/memoryController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { generalLimiter } from '../middlewares/rateLimiter.js';
import { validateMemory } from '../middlewares/validate.js';

const router = Router();
router.use(authMiddleware, generalLimiter);

router.get('/', listMemories);
router.post('/', validateMemory, createMemory);
router.patch('/:id', validateMemory, updateMemory);
router.delete('/clear-all', clearMemories);
router.delete('/:id', deleteMemory);

export default router;
