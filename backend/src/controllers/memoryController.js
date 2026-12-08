import mongoose from 'mongoose';
import Memory from '../models/Memory.js';

function invalidId(id) {
  return !mongoose.isValidObjectId(id);
}

export async function listMemories(req, res) {
  const memories = await Memory.find({ userId: req.user.id, isActive: true })
    .sort({ updatedAt: -1 })
    .lean();
  return res.json({ success: true, data: memories });
}

export async function createMemory(req, res) {
  const memory = await Memory.create({
    userId: req.user.id,
    fact: req.body.fact.trim(),
    category: req.body.category?.trim() || 'General',
    source: 'User Added',
  });
  return res.status(201).json({ success: true, data: memory });
}

export async function updateMemory(req, res) {
  const { id } = req.params;
  if (invalidId(id)) {
    return res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Memory ID is invalid.' } });
  }

  const memory = await Memory.findOneAndUpdate(
    { _id: id, userId: req.user.id, isActive: true },
    {
      ...(req.body.fact !== undefined && { fact: req.body.fact.trim() }),
      ...(req.body.category !== undefined && { category: req.body.category.trim() }),
    },
    { new: true, runValidators: true }
  );
  if (!memory) {
    return res.status(404).json({ success: false, error: { code: 'MEMORY_NOT_FOUND', message: 'Memory not found.' } });
  }
  return res.json({ success: true, data: memory });
}

export async function deleteMemory(req, res) {
  const { id } = req.params;
  if (invalidId(id)) {
    return res.status(400).json({ success: false, error: { code: 'INVALID_ID', message: 'Memory ID is invalid.' } });
  }

  const memory = await Memory.findOneAndDelete({ _id: id, userId: req.user.id });
  if (!memory) {
    return res.status(404).json({ success: false, error: { code: 'MEMORY_NOT_FOUND', message: 'Memory not found.' } });
  }
  return res.json({ success: true, data: { message: 'Memory deleted.' } });
}

export async function clearMemories(req, res) {
  await Memory.deleteMany({ userId: req.user.id });
  return res.json({ success: true, data: { message: 'Memories cleared.' } });
}
