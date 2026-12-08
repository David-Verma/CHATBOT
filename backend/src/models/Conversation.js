import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      default: 'New Conversation',
      maxlength: [255, 'Title cannot exceed 255 characters'],
      trim: true,
    },
    model: {
      type: String,
      default: 'gpt-4o',
    },
    isPinned: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    messagesCount: { type: Number, default: 0 },
    lastMessageAt: { type: Date, default: null },

    // Chat Lock / Private Chat Fields
    isLocked: { type: Boolean, default: false },
    pinHash: { type: String, default: null, select: false },
    failedAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
    otpCodeHash: { type: String, default: null, select: false },
    otpExpiresAt: { type: Date, default: null },
    otpAttempts: { type: Number, default: 0 },
    otpResendCooldown: { type: Date, default: null },
  },
  { timestamps: true }
);

// Compound index for user's conversations sorted by date
conversationSchema.index({ userId: 1, createdAt: -1 });
conversationSchema.index({ userId: 1, updatedAt: -1 });

const Conversation = mongoose.model('Conversation', conversationSchema);
export default Conversation;
