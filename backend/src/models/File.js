import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      default: null,
    },
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    originalName: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    size: {
      type: Number, // size in bytes
      required: true,
    },
    // Reference to where the actual file is stored (e.g. cloud storage path/URL)
    storageRef: {
      type: String,
      default: null,
    },
    storageProvider: {
      type: String,
      enum: ['local', 's3', 'gcs', 'azure'],
      default: 'local',
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'ready', 'error'],
      default: 'pending',
    },
    extractedText: {
      type: String,
      default: null,
      select: false, // Don't return in list queries
    },
  },
  { timestamps: true }
);

fileSchema.index({ userId: 1, createdAt: -1 });
fileSchema.index({ conversationId: 1 });

const File = mongoose.model('File', fileSchema);
export default File;
