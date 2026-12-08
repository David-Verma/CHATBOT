import { Router } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';
import { deleteFile, listFiles, uploadFile } from '../controllers/fileController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { generalLimiter } from '../middlewares/rateLimiter.js';

const uploadDir = path.resolve(process.cwd(), 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 10 * 1024 * 1024 },
  filename: (_req, file, callback) => callback(null, `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
});

function uploadSingle(req, res, next) {
  upload.single('file')(req, res, (error) => {
    if (!error) return next();
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        success: false,
        error: { code: 'FILE_TOO_LARGE', message: 'File size cannot exceed 10 MB.' },
      });
    }
    return res.status(400).json({
      success: false,
      error: { code: 'FILE_UPLOAD_FAILED', message: 'The file upload could not be completed.' },
    });
  });
}

const router = Router();
router.use(authMiddleware, generalLimiter);
router.get('/', listFiles);
router.post('/upload', uploadSingle, uploadFile);
router.delete('/:id', deleteFile);

export default router;
