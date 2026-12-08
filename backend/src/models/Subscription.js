import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true, // One active subscription per user
    },
    plan: {
      type: String,
      enum: ['free', 'pro', 'enterprise'],
      default: 'free',
    },
    status: {
      type: String,
      enum: ['active', 'expired', 'cancelled', 'pending'],
      default: 'active',
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
      default: null, // null means unlimited / free plan
    },
    // Payment provider references (for Razorpay integration later)
    providerCustomerId: {
      type: String,
      default: null,
    },
    providerSubscriptionId: {
      type: String,
      default: null,
    },
    providerPlanId: {
      type: String,
      default: null,
    },
    cancelledAt: {
      type: Date,
      default: null,
    },
    cancelReason: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

// Helper: check if subscription is currently active
subscriptionSchema.methods.isActive = function () {
  if (this.status !== 'active') return false;
  if (this.endDate && new Date() > this.endDate) return false;
  return true;
};

const Subscription = mongoose.model('Subscription', subscriptionSchema);
export default Subscription;
