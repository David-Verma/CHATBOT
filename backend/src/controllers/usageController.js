import mongoose from 'mongoose';
import Usage, { PLAN_LIMITS } from '../models/Usage.js';
import Subscription from '../models/Subscription.js';
import Message from '../models/Message.js';
import File from '../models/File.js';
import Memory from '../models/Memory.js';
import { ENV } from '../config/env.js';

function startOfDay() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function formatPlan(plan) {
  return plan.charAt(0).toUpperCase() + plan.slice(1);
}

export async function getUsageSummary(req, res) {
  const userId = req.user.id;
  const subscription = await Subscription.findOne({ userId }).lean();
  const plan = subscription?.status === 'active' ? subscription.plan : 'free';
  const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free;
  const usage = await Usage.getOrCreateCurrent(userId, plan);

  const userObjectId = mongoose.isValidObjectId(userId) ? new mongoose.Types.ObjectId(userId) : userId;

  const [dailyMessages, documentStorage, memorySlots] = await Promise.all([
    Message.countDocuments({ userId, sender: 'user', createdAt: { $gte: startOfDay() } }),
    File.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, bytes: { $sum: '$size' } } },
    ]),
    Memory.countDocuments({ userId, isActive: true }),
  ]);

  const provider = ENV.GROQ_API_KEY
    ? 'Groq'
    : ENV.GEMINI_API_KEY
      ? 'Google Gemini'
      : ENV.OPENROUTER_API_KEY
        ? 'OpenRouter'
        : 'Not configured';
  const configuredModels = ENV.GROQ_API_KEY
    ? [ENV.GROQ_MODEL]
    : ENV.GEMINI_API_KEY
      ? [ENV.GEMINI_MODEL]
      : ENV.OPENROUTER_API_KEY
        ? [ENV.OPENROUTER_MODEL]
        : [];

  return res.json({
    success: true,
    data: {
      plan,
      planLabel: formatPlan(plan),
      dailyMessages: usage.messagesUsed,
      dailyMessageLimit: limits.messagesPerDay,
      monthlyTokens: usage.tokensUsed,
      monthlyTokenLimit: limits.tokensPerMonth,
      documentStorageBytes: documentStorage[0]?.bytes || 0,
      documentStorageLimitBytes: plan === 'pro' ? 1024 * 1024 * 1024 : 10 * 1024 * 1024,
      memorySlots,
      memorySlotLimit: plan === 'pro' ? 100 : 20,
      provider,
      configuredModels,
      periodEnd: usage.periodEnd,
    },
  });
}
