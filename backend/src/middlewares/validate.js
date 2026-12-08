import { body, param, validationResult } from 'express-validator';

// ────────────────────────────────────────────
// Reusable: run validation and return errors
// ────────────────────────────────────────────
export function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: errors.array()[0].msg,
        fields: errors.array().reduce((acc, e) => {
          acc[e.path] = e.msg;
          return acc;
        }, {}),
      },
    });
  }
  next();
}

// ────────────────────────────────────────────
// Auth validators
// ────────────────────────────────────────────
export const validateRegister = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters.'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required.')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters.')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number.'),
  handleValidation,
];

export const validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required.'),
  handleValidation,
];

export const validateOTP = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('otp')
    .notEmpty().withMessage('OTP code is required.')
    .isLength({ min: 6, max: 6 }).withMessage('OTP must be exactly 6 digits.')
    .isNumeric().withMessage('OTP must contain only numbers.'),
  handleValidation,
];

export const validateForgotPassword = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  handleValidation,
];

export const validateResetPassword = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('otp')
    .notEmpty().withMessage('Verification code is required.')
    .isLength({ min: 6, max: 6 }).withMessage('Verification code must be exactly 6 digits.')
    .isNumeric().withMessage('Verification code must contain only numbers.'),
  body('newPassword')
    .notEmpty().withMessage('New password is required.')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters.')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number.'),
  handleValidation,
];


// ────────────────────────────────────────────
// Conversation validators
// ────────────────────────────────────────────
export const validateConversation = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 255 }).withMessage('Title cannot exceed 255 characters.'),
  handleValidation,
];

// ────────────────────────────────────────────
// Message validators
// ────────────────────────────────────────────
export const validateMessage = [
  body('content')
    .notEmpty().withMessage('Message content is required.')
    .isLength({ min: 1, max: 32000 }).withMessage('Message cannot exceed 32,000 characters.'),
  handleValidation,
];

// ────────────────────────────────────────────
// Memory validators
// ────────────────────────────────────────────
export const validateMemory = [
  body('fact')
    .trim()
    .notEmpty().withMessage('Memory fact is required.')
    .isLength({ max: 1000 }).withMessage('Memory fact cannot exceed 1,000 characters.'),
  body('category')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Category cannot exceed 100 characters.'),
  handleValidation,
];

export const validatePreferences = [
  body('name').optional().trim().isLength({ min: 1, max: 100 }).withMessage('Name must be between 1 and 100 characters.'),
  body('phone').optional().trim().isLength({ max: 30 }).withMessage('Phone number cannot exceed 30 characters.'),
  body('memoryEnabled').optional().isBoolean().withMessage('memoryEnabled must be a boolean.'),
  body('themePreference').optional().isIn(['dark', 'light', 'system']).withMessage('Theme preference is invalid.'),
  body('onboardingCompleted').optional().isBoolean().withMessage('onboardingCompleted must be a boolean.'),
  body('useCase').optional().isString().isLength({ max: 50 }).withMessage('Use case is invalid.'),
  body('responseStyle').optional().isString().isLength({ max: 50 }).withMessage('Response style is invalid.'),
  body('customInstructions')
    .optional()
    .isString().withMessage('Custom instructions must be text.')
    .isLength({ max: 2000 }).withMessage('Custom instructions cannot exceed 2,000 characters.'),
  handleValidation,
];

