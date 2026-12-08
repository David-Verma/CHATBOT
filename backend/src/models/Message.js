import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sender: {
      type: String,
      enum: ['user', 'assistant', 'system'],
      required: true,
    },
    content: {
      type: String,
      required: true,
      maxlength: [32000, 'Message content cannot exceed 32,000 characters'],
    },
    model: {
      type: String,
      default: null,
    },
    provider: {
      type: String,
      enum: ['groq', 'gemini', 'openrouter', 'openai', 'mistral', null],
      default: null,
    },
    tokensUsed: {
      type: Number,
      default: 0,
    },
    attachments: [
      {
        fileId: { type: mongoose.Schema.Types.ObjectId, ref: 'File' },
        filename: String,
        mimeType: String,
        size: Number,
        storageRef: String,
      },
    ],
    isError: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Compound index for fetching all messages in a conversation by time
messageSchema.index({ conversationId: 1, createdAt: 1 });
messageSchema.index({ userId: 1, createdAt: -1 });

const Message = mongoose.model('Message', messageSchema);
export default Message;
