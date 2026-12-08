import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import File from '../models/File.js';
import { extractText, validateDocumentType } from '../services/documentService.js';

const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function invalidId(id) {
  return !mongoose.isValidObjectId(id);
}

function safeOriginalName(name) {
  return path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 255);
}

export async function listFiles(req, res) {
  const files = await File.find({ userId: req.user.id })
    .select('-extractedText')
    .sort({ createdAt: -1 })
    .lean();
  return res.json({ success: true, data: files });
}

export async function uploadFile(req, res) {
  if (!req.file) {
    return res.status(400).json({ success: false, error: { code: 'FILE_REQUIRED', message: 'A file is required.' } });
  }
  if (req.file.size > MAX_FILE_SIZE) {
    await fs.unlink(req.file.path).catch(() => {});
    return res.status(413).json({ success: false, error: { code: 'FILE_TOO_LARGE', message: 'File size cannot exceed 10 MB.' } });
  }

  let extension;
  try {
    extension = validateDocumentType(req.file.originalname, req.file.mimetype);
  } catch (error) {
    await fs.unlink(req.file.path).catch(() => {});
    return res.status(415).json({ success: false, error: { code: error.code, message: error.message } });
  }

  const originalName = safeOriginalName(req.file.originalname);
  const storedName = `${crypto.randomUUID()}${extension}`;
  const storedPath = path.join(UPLOAD_DIR, storedName);
  await fs.rename(req.file.path, storedPath);

  const file = await File.create({
    userId: req.user.id,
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
    return res.status(201).json({ success: true, data: responseFile });
  } catch (error) {
    file.status = 'error';
    await file.save();
    await fs.unlink(storedPath).catch(() => {});
    return res.status(422).json({
      success: false,
      error: { code: 'FILE_PROCESSING_FAILED', message: 'The file could not be processed.' },
    });
  }
}

export async function deleteFile(req, res) {
  const { id } = req.params;
  if (invalidId(id)) {
    return res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'File ID is invalid.' } });
  }
  const file = await File.findOneAndDelete({ _id: id, userId: req.user.id });
  if (!file) {
    return res.status(404).json({ success: false, error: { code: 'FILE_NOT_FOUND', message: 'File not found.' } });
  }
  if (file.storageRef) await fs.unlink(path.join(UPLOAD_DIR, path.basename(file.storageRef))).catch(() => {});
  return res.json({ success: true, data: { message: 'File deleted.' } });
}
