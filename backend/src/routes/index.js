import { Router } from 'express';
import authRoutes from './authRoutes.js';
import chatRoutes from './chatRoutes.js';
import messageRoutes from './messageRoutes.js';
import memoryRoutes from './memoryRoutes.js';
import fileRoutes from './fileRoutes.js';
import usageRoutes from './usageRoutes.js';
import subscriptionRoutes from './subscriptionRoutes.js';
import storageRoutes from './storageRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/chats', chatRoutes);
router.use('/messages', messageRoutes);
router.use('/memories', memoryRoutes);
router.use('/files', fileRoutes);
router.use('/usage', usageRoutes);
router.use('/subscription', subscriptionRoutes);
router.use('/storage', storageRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'NEXA AI API Server',
    timestamp: new Date().toISOString(),
  });
});

export default router;
