import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import Usage, { PLAN_LIMITS } from '../models/Usage.js';
import { memoryDb } from '../config/db.js';

function safeUser(user, subscription = null) {
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.password;
  delete obj.otp;
  delete obj.__v;
  obj.plan = subscription?.status === 'active' ? subscription.plan : (obj.plan || 'free');
  return obj;
}

// ────────────────────────────────────────────
// GET /api/v1/subscription
// ────────────────────────────────────────────
export async function getSubscription(req, res) {
  try {
    const userId = req.user.id;

    if (!memoryDb.isInMemory) {
      let subscription = await Subscription.findOne({ userId });
      if (!subscription) {
        subscription = await Subscription.create({ userId, plan: 'free', status: 'active' });
      }
      const plan = subscription.status === 'active' ? subscription.plan : 'free';
      const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free;

      return res.json({
        success: true,
        data: {
          subscription,
          plan,
          limits,
        },
      });
    }

    // In-memory fallback
    return res.json({
      success: true,
      data: {
        subscription: { plan: 'free', status: 'active' },
        plan: 'free',
        limits: PLAN_LIMITS.free,
      },
    });
  } catch (err) {
    console.error('[GetSubscription Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to fetch subscription details.' },
    });
  }
}

// ────────────────────────────────────────────
// POST /api/v1/subscription/change-plan
// ────────────────────────────────────────────
export async function changePlan(req, res) {
  try {
    const userId = req.user.id;
    const { plan: targetPlan } = req.body;

    const validPlans = ['free', 'pro', 'enterprise'];
    if (!targetPlan || !validPlans.includes(targetPlan)) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_PLAN', message: 'Invalid plan selected.' },
      });
    }

    if (!memoryDb.isInMemory) {
      let subscription = await Subscription.findOne({ userId });
      if (!subscription) {
        subscription = await Subscription.create({ userId, plan: 'free', status: 'active' });
      }

      const currentPlan = subscription.plan;

      // If requested target plan is the same as current
      if (currentPlan === targetPlan) {
        const user = await User.findById(userId);
        return res.json({
          success: true,
          data: {
            message: `Account is already on the ${targetPlan.toUpperCase()} tier.`,
            user: safeUser(user, subscription),
            subscription,
          },
        });
      }

      // Upgrading to Pro or Enterprise requires active checkout/payment gateway integration
      if (targetPlan === 'pro' || targetPlan === 'enterprise') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'PAYMENT_REQUIRED',
            message: 'Online payment gateway is not configured yet. Direct upgrades without checkout verification are disabled.',
          },
        });
      }

      // Downgrading to Free plan is permitted and persisted
      if (targetPlan === 'free') {
        subscription.plan = 'free';
        subscription.status = 'active';
        await subscription.save();

        // Update Usage limits for Free tier
        const freeLimits = PLAN_LIMITS.free;
        const usage = await Usage.getOrCreateCurrent(userId, 'free');
        usage.plan = 'free';
        usage.messagesLimit = freeLimits.messagesPerDay;
        usage.tokensLimit = freeLimits.tokensPerMonth;
        await usage.save();

        const user = await User.findById(userId);
        return res.json({
          success: true,
          data: {
            message: 'Successfully updated plan to Free Tier.',
            user: safeUser(user, subscription),
            subscription,
          },
        });
      }
    }

    // In-memory path fallback
    if (targetPlan === 'pro' || targetPlan === 'enterprise') {
      return res.status(400).json({
        success: false,
        error: {
          code: 'PAYMENT_REQUIRED',
          message: 'Payment gateway is not configured yet.',
        },
      });
    }

    return res.json({
      success: true,
      data: {
        message: 'Plan is Free Tier.',
        user: { id: userId, plan: 'free' },
        subscription: { plan: 'free', status: 'active' },
      },
    });

  } catch (err) {
    console.error('[ChangePlan Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to process plan change.' },
    });
  }
}
