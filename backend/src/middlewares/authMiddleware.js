import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';

/**
 * authMiddleware — verifies Bearer JWT token.
 * Returns 401 if missing or invalid. Never falls through with a fake demo user.
 */
export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: {
        code: 'AUTH_REQUIRED',
        message: 'Authentication required. Please log in.',
      },
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    req.user = decoded; // { id, email, role }
    next();
  } catch (err) {
    const isExpired = err.name === 'TokenExpiredError';
    return res.status(401).json({
      success: false,
      error: {
        code: isExpired ? 'TOKEN_EXPIRED' : 'TOKEN_INVALID',
        message: isExpired
          ? 'Your session has expired. Please log in again.'
          : 'Invalid authentication token.',
      },
    });
  }
}

/**
 * optionalAuthMiddleware — allows request even if unauthenticated.
 * If valid Bearer token provided, sets req.user to decoded payload.
 * Otherwise sets req.user to guest demo user object.
 */
export function optionalAuthMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, ENV.JWT_SECRET);
      req.user = decoded;
      return next();
    } catch {
      // Invalid or expired token; fallback to guest
    }
  }

  req.user = { id: 'guest_user', email: 'guest@chatly.ai', role: 'guest' };
  next();
}

/**
 * adminMiddleware — requires authenticated user with role === 'admin'.
 * Must be used AFTER authMiddleware.
 */
export function adminMiddleware(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: {
        code: 'FORBIDDEN',
        message: 'Administrator access required.',
      },
    });
  }
  next();
}

