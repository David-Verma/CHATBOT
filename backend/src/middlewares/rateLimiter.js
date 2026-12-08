import rateLimit, { ipKeyGenerator } from 'express-rate-limit';

// ────────────────────────────────────────────
// Auth endpoints — strict (5 attempts per 15 min)
// ────────────────────────────────────────────
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many authentication attempts. Please wait 15 minutes and try again.',
    },
  },
  skipSuccessfulRequests: true,
});

// ────────────────────────────────────────────
// AI / Message endpoints — per-user-IP (30 per minute)
// ────────────────────────────────────────────
export const messageLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.user?.id || ipKeyGenerator(req.ip),
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'You are sending messages too quickly. Please slow down.',
    },
  },
});

// ────────────────────────────────────────────
// General API limiter (100 per minute)
// ────────────────────────────────────────────
export const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests. Please slow down.',
    },
  },
});
