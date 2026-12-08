import mongoose from 'mongoose';

// Plan limits definition (centralized here)
export const PLAN_LIMITS = {
  free: { messagesPerDay: 20, tokensPerMonth: 50000, storageLimitBytes: 100 * 1024 * 1024 }, // 100 MB Free Plan Storage Limit
  pro: { messagesPerDay: 1000, tokensPerMonth: 2000000, storageLimitBytes: 10 * 1024 * 1024 * 1024 }, // 10 GB Pro Storage Limit
  enterprise: { messagesPerDay: 999999, tokensPerMonth: 999999999, storageLimitBytes: 100 * 1024 * 1024 * 1024 }, // 100 GB Enterprise Storage Limit
};

const usageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    plan: {
      type: String,
      enum: ['free', 'pro', 'enterprise'],
      default: 'free',
    },
    // Daily Usage Period — resets per user at the start of each day
    periodStart: {
      type: Date,
      required: true,
    },
    periodEnd: {
      type: Date,
      required: true,
    },
    messagesUsed: { type: Number, default: 0 },
    messagesLimit: { type: Number, default: 20 },
    tokensUsed: { type: Number, default: 0 },
    tokensLimit: { type: Number, default: 50000 },
  },
  { timestamps: true }
);

// Compound unique index: one usage record per user per day
usageSchema.index({ userId: 1, periodStart: 1 }, { unique: true });

// Static method: get or create current daily period usage for a user
usageSchema.statics.getOrCreateCurrent = async function (userId, plan = 'free') {
  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const periodEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

  let usage = await this.findOne({ userId, periodStart });

  const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free;

  if (!usage) {
    // Count user messages sent today to initialize current day usage accurately
    let countToday = 0;
    try {
      const MessageModel = mongoose.models.Message || mongoose.model('Message');
      countToday = await MessageModel.countDocuments({
        userId,
        sender: 'user',
        createdAt: { $gte: periodStart, $lte: periodEnd },
      });
    } catch {
      countToday = 0;
    }

    usage = await this.create({
      userId,
      plan,
      periodStart,
      periodEnd,
      messagesUsed: countToday,
      messagesLimit: limits.messagesPerDay,
      tokensUsed: 0,
      tokensLimit: limits.tokensPerMonth,
    });
  } else {
    // Sync active plan limits if plan was updated
    if (usage.plan !== plan || usage.messagesLimit !== limits.messagesPerDay) {
      usage.plan = plan;
      usage.messagesLimit = limits.messagesPerDay;
      usage.tokensLimit = limits.tokensPerMonth;
      await usage.save();
    }
  }

  return usage;
};

// Instance method: check if user has remaining messages today
usageSchema.methods.hasRemainingMessages = function () {
  return this.messagesUsed < this.messagesLimit;
};

const Usage = mongoose.model('Usage', usageSchema);
export default Usage;
