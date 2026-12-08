import mongoose from 'mongoose';

const memorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    category: {
      type: String,
      default: 'General',
      maxlength: 100,
      trim: true,
    },
    fact: {
      type: String,
      required: [true, 'Memory fact is required'],
      maxlength: [1000, 'Memory fact cannot exceed 1000 characters'],
      trim: true,
    },
    source: {
      type: String,
      default: 'Conversation Context',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

memorySchema.index({ userId: 1, createdAt: -1 });

const Memory = mongoose.model('Memory', memorySchema);
export default Memory;
