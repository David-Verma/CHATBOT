import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import File from '../models/File.js';
import Subscription from '../models/Subscription.js';
import { PLAN_LIMITS } from '../models/Usage.js';
import { extractText, validateDocumentType } from '../services/documentService.js';

const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');

function invalidId(id) {
  return !mongoose.isValidObjectId(id);
}

function safeOriginalName(name) {
  return path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 255);
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export async function getStorageSummary(req, res) {
  try {
    const userId = req.user.id;
    const subscription = await Subscription.findOne({ userId }).lean();
    const plan = subscription?.status === 'active' ? subscription.plan : 'free';
    const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free;
    const storageLimitBytes = limits.storageLimitBytes || 100 * 1024 * 1024;

    const files = await File.find({ userId })
      .select('-extractedText')
      .sort({ createdAt: -1 })
      .lean();

    const usedBytes = files.reduce((acc, f) => acc + (f.size || 0), 0);
    const remainingBytes = Math.max(0, storageLimitBytes - usedBytes);

    return res.json({
      success: true,
      data: {
        plan,
        usedBytes,
        storageLimitBytes,
        remainingBytes,
        files: files.map((f) => ({
          ...f,
          id: f._id,
          sizeFormatted: formatBytes(f.size),
        })),
      },
    });
  } catch (err) {
    console.error('[getStorageSummary]:', err);
    return res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to fetch storage summary.' },
    });
  }
}

export async function uploadStorageFile(req, res) {
  try {
    const userId = req.user.id;
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: { code: 'FILE_REQUIRED', message: 'A file is required.' },
      });
    }

    const subscription = await Subscription.findOne({ userId }).lean();
    const plan = subscription?.status === 'active' ? subscription.plan : 'free';
    const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free;
    const storageLimitBytes = limits.storageLimitBytes || 100 * 1024 * 1024;

    // Aggregate user's current total storage usage
    const totalAgg = await File.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: null, totalBytes: { $sum: '$size' } } },
    ]);
    const currentUsedBytes = totalAgg[0]?.totalBytes || 0;

    // Check if new file upload exceeds 100 MB plan capacity
    if (currentUsedBytes + req.file.size > storageLimitBytes) {
      await fs.unlink(req.file.path).catch(() => {});
      return res.status(400).json({
        success: false,
        error: {
          code: 'STORAGE_LIMIT_EXCEEDED',
          message: `Upload rejected. Total user storage cannot exceed your plan limit of ${formatBytes(storageLimitBytes)} (Current used: ${formatBytes(currentUsedBytes)}, File size: ${formatBytes(req.file.size)}).`,
        },
      });
    }

    let extension;
    try {
      extension = validateDocumentType(req.file.originalname, req.file.mimetype);
    } catch (error) {
      await fs.unlink(req.file.path).catch(() => {});
      return res.status(415).json({
        success: false,
        error: { code: error.code || 'UNSUPPORTED_MEDIA_TYPE', message: error.message },
      });
    }

    const originalName = safeOriginalName(req.file.originalname);
    const storedName = `${crypto.randomUUID()}${extension}`;
    const storedPath = path.join(UPLOAD_DIR, storedName);
    await fs.rename(req.file.path, storedPath);

    const file = await File.create({
      userId,
      originalName,
      filename: storedName,
      mimeType: req.file.mimetype,
      size: req.file.size,
      storageRef: storedName,
      status: 'processing',
    });

    try {
      const text = (await extractText(storedPath, extension)).slice(0, 500000);
      file.extractedText = text;
      file.status = 'ready';
      await file.save();

      const responseFile = file.toObject();
      delete responseFile.extractedText;
      responseFile.id = responseFile._id;
      responseFile.sizeFormatted = formatBytes(file.size);

      return res.status(201).json({ success: true, data: responseFile });
    } catch {
      file.status = 'ready';
      await file.save();
      const responseFile = file.toObject();
      delete responseFile.extractedText;
      responseFile.id = responseFile._id;
      responseFile.sizeFormatted = formatBytes(file.size);
      return res.status(201).json({ success: true, data: responseFile });
    }
  } catch (err) {
    console.error('[uploadStorageFile]:', err);
    if (req.file?.path) await fs.unlink(req.file.path).catch(() => {});
    return res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to upload storage file.' },
    });
  }
}

export async function downloadStorageFile(req, res) {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    if (invalidId(id)) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_ID', message: 'File ID is invalid.' },
      });
    }

    const file = await File.findOne({ _id: id, userId });
    if (!file) {
      return res.status(404).json({
        success: false,
        error: { code: 'FILE_NOT_FOUND', message: 'File not found or access denied.' },
      });
    }

    const safeFilename = path.basename(file.filename);
    const filePath = path.join(UPLOAD_DIR, safeFilename);

    return res.download(filePath, file.originalName);
  } catch (err) {
    console.error('[downloadStorageFile]:', err);
    return res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to download file.' },
    });
  }
}

export async function deleteStorageFile(req, res) {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    if (invalidId(id)) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_ID', message: 'File ID is invalid.' },
      });
    }

    const file = await File.findOneAndDelete({ _id: id, userId });
    if (!file) {
      return res.status(404).json({
        success: false,
        error: { code: 'FILE_NOT_FOUND', message: 'File not found or access denied.' },
      });
    }

    if (file.storageRef) {
      const safeFilename = path.basename(file.storageRef);
      await fs.unlink(path.join(UPLOAD_DIR, safeFilename)).catch(() => {});
    }

    return res.json({
      success: true,
      data: { message: 'File deleted successfully.', id },
    });
  } catch (err) {
    console.error('[deleteStorageFile]:', err);
    return res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to delete file.' },
    });
  }
}
