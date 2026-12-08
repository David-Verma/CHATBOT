import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { memoryDb } from '../config/db.js';
import { generateOTP, sendOTPEmail, sendWelcomeEmail, sendPasswordResetEmail } from '../services/emailService.js';
import User from '../models/User.js';
import Subscription from '../models/Subscription.js';
import Usage from '../models/Usage.js';

// ────────────────────────────────────────────
// Helper: generate JWT token
// ────────────────────────────────────────────
function signToken(user) {
  return jwt.sign(
    { id: user._id || user.id, email: user.email, role: user.role },
    ENV.JWT_SECRET,
    { expiresIn: ENV.JWT_EXPIRY }
  );
}

// ────────────────────────────────────────────
// Helper: safe user response (no password/otp)
// ────────────────────────────────────────────
function safeUser(user, subscription = null) {
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.password;
  delete obj.otp;
  delete obj.__v;
  obj.plan = subscription?.status === 'active' ? subscription.plan : (obj.plan || 'free');
  return obj;
}

// ────────────────────────────────────────────
// In-memory auth (fallback when MongoDB unavailable)
// ────────────────────────────────────────────
import bcrypt from 'bcryptjs';

async function registerInMemory(name, email, phone, password) {
  if (memoryDb.users.has(email)) {
    throw { status: 409, code: 'EMAIL_EXISTS', message: 'An account with this email already exists.' };
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = {
    id: `usr_${Date.now()}`,
    name,
    email,
    phone: phone || '',
    password: hashedPassword,
    role: 'user',
    isEmailVerified: true, // Skip OTP in fallback mode
    createdAt: new Date().toISOString(),
  };
  memoryDb.users.set(email, user);
  return user;
}

async function loginInMemory(email, password) {
  const user = memoryDb.users.get(email);
  if (!user) {
    throw { status: 401, code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' };
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw { status: 401, code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' };
  }
  return user;
}

// ────────────────────────────────────────────
// POST /api/v1/auth/register
// ────────────────────────────────────────────
export async function register(req, res) {
  try {
    const { name, email, phone, password } = req.body;

    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanName = (name || '').trim();

    // ── MongoDB path ──
    if (!memoryDb.isInMemory) {
      const existing = await User.findOne({ email: cleanEmail });
      if (existing) {
        if (!existing.isEmailVerified) {
          const otp = generateOTP();
          existing.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
          if (cleanName) existing.name = cleanName;
          await existing.save();
          try {
            await sendOTPEmail(cleanEmail, existing.name, otp);
          } catch (emailErr) {
            console.error('[Register] Email resend failed:', emailErr.message);
            return res.status(503).json({
              success: false,
              error: {
                code: 'EMAIL_DELIVERY_FAILED',
                message: 'We could not send the verification email. Please try again later.',
              },
            });
          }
          return res.status(201).json({
            success: true,
            data: {
              message: 'A new verification code has been sent to your inbox (check Spam/Junk if delayed).',
              requiresVerification: true,
              email: cleanEmail,
              ...(ENV.NODE_ENV !== 'production' ? { devOtp: otp } : {}),
            },
          });
        }
        return res.status(409).json({
          success: false,
          error: { code: 'EMAIL_EXISTS', message: 'An account with this email already exists.' },
        });
      }

      // Generate OTP before creation
      const otp = generateOTP();
      const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

      // Create user with OTP attached (password is hashed in pre-save hook)
      await User.create({
        name: cleanName,
        email: cleanEmail,
        phone: (phone || '').trim(),
        password,
        role: 'user',
        otp: { code: otp, expiresAt: otpExpiresAt },
      });

      // Send OTP email
      try {
        await sendOTPEmail(cleanEmail, cleanName, otp);
      } catch (emailErr) {
        console.error('[Register] Email send failed:', emailErr.message);
        return res.status(503).json({
          success: false,
          error: {
            code: 'EMAIL_DELIVERY_FAILED',
            message: 'We could not send the verification email. Please check your email configuration and try again.',
          },
        });
      }

      return res.status(201).json({
        success: true,
        data: {
          message: 'Account created. Please verify your email with the OTP sent to your inbox (check Spam/Junk if delayed).',
          requiresVerification: true,
          email: cleanEmail,
          ...(ENV.NODE_ENV !== 'production' ? { devOtp: otp } : {}),
        },
      });
    }

    // ── In-memory path ──
    const user = await registerInMemory(name, email, phone, password);
    const { password: _, ...userSafe } = user;
    const token = jwt.sign({ id: user.id, email, role: user.role }, ENV.JWT_SECRET, { expiresIn: ENV.JWT_EXPIRY });

    return res.status(201).json({
      success: true,
      data: {
        user: userSafe,
        token,
        message: 'Account created successfully (in-memory mode).',
      },
    });

  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({
        success: false,
        error: { code: err.code, message: err.message },
      });
    }
    console.error('[Register Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Registration failed. Please try again.' },
    });
  }
}

// ────────────────────────────────────────────
// POST /api/v1/auth/verify-otp
// ────────────────────────────────────────────
export async function verifyOTP(req, res) {
  try {
    const { email, otp } = req.body;

    if (memoryDb.isInMemory) {
      return res.status(400).json({
        success: false,
        error: { code: 'NOT_SUPPORTED', message: 'OTP verification not available in offline mode.' },
      });
    }

    const user = await User.findOne({ email }).select('+otp.code +otp.expiresAt');
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'No account found with this email.' },
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        error: { code: 'ALREADY_VERIFIED', message: 'Your email is already verified. Please log in.' },
      });
    }

    if (!user.otp?.code || !user.otp?.expiresAt) {
      return res.status(400).json({
        success: false,
        error: { code: 'OTP_NOT_FOUND', message: 'No pending OTP found. Please request a new code.' },
      });
    }

    if (new Date() > user.otp.expiresAt) {
      return res.status(400).json({
        success: false,
        error: { code: 'OTP_EXPIRED', message: 'Your OTP has expired. Please request a new one.' },
      });
    }

    if (user.otp.code !== otp) {
      return res.status(400).json({
        success: false,
        error: { code: 'OTP_INVALID', message: 'Incorrect verification code. Please try again.' },
      });
    }

    // Mark verified, clear OTP
    user.isEmailVerified = true;
    user.otp = undefined;
    user.lastLoginAt = new Date();
    await user.save();

    // Create default free subscription and usage record
    const subscription = await Subscription.findOneAndUpdate(
      { userId: user._id },
      { userId: user._id, plan: 'free', status: 'active' },
      { upsert: true, new: true }
    );
    await Usage.getOrCreateCurrent(user._id, 'free');

    // Send welcome email (non-blocking)
    sendWelcomeEmail(email, user.name).catch(() => {});

    const token = signToken(user);

    return res.json({
      success: true,
      data: {
        user: safeUser(user, subscription),
        token,
        message: 'Email verified successfully. Welcome to NEXA AI!',
      },
    });

  } catch (err) {
    console.error('[VerifyOTP Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Verification failed. Please try again.' },
    });
  }
}

// ────────────────────────────────────────────
// POST /api/v1/auth/resend-otp
// ────────────────────────────────────────────
export async function resendOTP(req, res) {
  try {
    const { email } = req.body;

    if (memoryDb.isInMemory) {
      return res.status(400).json({
        success: false,
        error: { code: 'NOT_SUPPORTED', message: 'OTP not available in offline mode.' },
      });
    }

    const cleanEmail = (email || '').trim().toLowerCase();
    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'No account found with this email.' },
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        error: { code: 'ALREADY_VERIFIED', message: 'Email already verified.' },
      });
    }

    const otp = generateOTP();
    user.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
    await user.save();
    await sendOTPEmail(cleanEmail, user.name, otp);

    res.json({
      success: true,
      data: {
        message: 'A new verification code has been sent to your email (check Spam folder if delayed).',
        ...(ENV.NODE_ENV !== 'production' ? { devOtp: otp } : {}),
      },
    });

  } catch (err) {
    console.error('[ResendOTP Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to resend OTP.' },
    });
  }
}

// ────────────────────────────────────────────
// POST /api/v1/auth/forgot-password
// ────────────────────────────────────────────
export async function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    if (memoryDb.isInMemory) {
      return res.status(400).json({
        success: false,
        error: { code: 'NOT_SUPPORTED', message: 'Password reset is not supported in offline mode.' },
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      // Return safe message without exposing whether user exists
      return res.json({
        success: true,
        data: { message: 'If an account exists with this email, a verification code has been sent.' },
      });
    }

    const otp = generateOTP();
    user.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
    await user.save();

    try {
      await sendPasswordResetEmail(email, user.name, otp);
    } catch (emailErr) {
      console.error('[ForgotPassword] Email send error:', emailErr.message);
      return res.status(503).json({
        success: false,
        error: { code: 'EMAIL_DELIVERY_FAILED', message: 'Failed to send password reset email. Please try again later.' },
      });
    }

    return res.json({
      success: true,
      data: { message: 'A 6-digit password reset code has been sent to your inbox.' },
    });
  } catch (err) {
    console.error('[ForgotPassword Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to process password reset request.' },
    });
  }
}

// ────────────────────────────────────────────
// POST /api/v1/auth/reset-password
// ────────────────────────────────────────────
export async function resetPassword(req, res) {
  try {
    const { email, otp, newPassword } = req.body;

    if (memoryDb.isInMemory) {
      return res.status(400).json({
        success: false,
        error: { code: 'NOT_SUPPORTED', message: 'Password reset is not supported in offline mode.' },
      });
    }

    const user = await User.findOne({ email }).select('+otp.code +otp.expiresAt +password');
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'No account found with this email address.' },
      });
    }

    if (!user.otp?.code || !user.otp?.expiresAt) {
      return res.status(400).json({
        success: false,
        error: { code: 'OTP_NOT_FOUND', message: 'No pending reset code found. Please request a new code.' },
      });
    }

    if (new Date() > user.otp.expiresAt) {
      return res.status(400).json({
        success: false,
        error: { code: 'OTP_EXPIRED', message: 'Your reset code has expired. Please request a new one.' },
      });
    }

    if (user.otp.code !== otp) {
      return res.status(400).json({
        success: false,
        error: { code: 'OTP_INVALID', message: 'Incorrect verification code. Please check and try again.' },
      });
    }

    // Set new password (will be hashed in userSchema pre('save'))
    user.password = newPassword;
    user.otp = undefined;
    await user.save();

    return res.json({
      success: true,
      data: { message: 'Password reset successfully! You can now sign in with your new password.' },
    });
  } catch (err) {
    console.error('[ResetPassword Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to reset password. Please try again.' },
    });
  }
}

// ────────────────────────────────────────────
// POST /api/v1/auth/login
// ────────────────────────────────────────────
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    // ── MongoDB path ──
    if (!memoryDb.isInMemory) {
      // select: false fields must be explicitly selected
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        return res.status(401).json({
          success: false,
          error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
        });
      }

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
        });
      }

      if (!user.isEmailVerified) {
        return res.status(403).json({
          success: false,
          error: {
            code: 'EMAIL_NOT_VERIFIED',
            message: 'Please verify your email before logging in.',
            requiresVerification: true,
            email,
          },
        });
      }

      if (!user.isActive) {
        return res.status(403).json({
          success: false,
          error: { code: 'ACCOUNT_DISABLED', message: 'Your account has been disabled. Please contact support.' },
        });
      }

      user.lastLoginAt = new Date();
      await user.save();

      // Ensure subscription and usage records exist
      const subscription = await Subscription.findOneAndUpdate(
        { userId: user._id },
        { $setOnInsert: { userId: user._id, plan: 'free', status: 'active' } },
        { upsert: true, new: true }
      );
      const plan = subscription?.status === 'active' ? subscription.plan : 'free';
      await Usage.getOrCreateCurrent(user._id, plan);

      const token = signToken(user);
      return res.json({
        success: true,
        data: { user: safeUser(user, subscription), token },
      });
    }

    // ── In-memory path ──
    const user = await loginInMemory(email, password);
    const { password: _, ...userSafe } = user;
    const token = jwt.sign({ id: user.id, email, role: user.role }, ENV.JWT_SECRET, { expiresIn: ENV.JWT_EXPIRY });

    return res.json({
      success: true,
      data: { user: userSafe, token },
    });

  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({
        success: false,
        error: { code: err.code, message: err.message },
      });
    }
    console.error('[Login Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Login failed. Please try again.' },
    });
  }
}

// ────────────────────────────────────────────
// GET /api/v1/auth/me
// ────────────────────────────────────────────
export async function getMe(req, res) {
  try {
    if (!memoryDb.isInMemory) {
      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          error: { code: 'USER_NOT_FOUND', message: 'User account not found.' },
        });
      }

      // Also fetch subscription
      const subscription = await Subscription.findOne({ userId: user._id });
      const usage = await Usage.getOrCreateCurrent(user._id, subscription?.plan || 'free');

      return res.json({
        success: true,
        data: {
          user: safeUser(user),
          subscription: subscription || { plan: 'free', status: 'active' },
          usage: {
            messagesUsed: usage.messagesUsed,
            messagesLimit: usage.messagesLimit,
            tokensUsed: usage.tokensUsed,
            tokensLimit: usage.tokensLimit,
            periodEnd: usage.periodEnd,
          },
        },
      });
    }

    // In-memory fallback
    const user = Array.from(memoryDb.users.values()).find((u) => u.id === req.user.id || u.email === req.user.email);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'Session user not found.' },
      });
    }

    const { password: _, ...userSafe } = user;
    return res.json({ success: true, data: { user: userSafe } });

  } catch (err) {
    console.error('[GetMe Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to fetch user profile.' },
    });
  }
}

export async function updatePreferences(req, res) {
  try {
    const updates = {};
    if (req.body.name !== undefined && req.body.name.trim()) updates.name = req.body.name.trim();
    if (req.body.phone !== undefined) updates.phone = req.body.phone.trim();
    if (req.body.memoryEnabled !== undefined) updates.memoryEnabled = req.body.memoryEnabled;
    if (req.body.themePreference !== undefined) updates.themePreference = req.body.themePreference;
    if (req.body.onboardingCompleted !== undefined) updates.onboardingCompleted = req.body.onboardingCompleted;
    if (req.body.useCase !== undefined) updates.useCase = req.body.useCase.trim();
    if (req.body.responseStyle !== undefined) updates.responseStyle = req.body.responseStyle.trim();
    if (req.body.customInstructions !== undefined) updates.customInstructions = req.body.customInstructions.trim();

    if (memoryDb.isInMemory) {
      const user = Array.from(memoryDb.users.values()).find((u) => u.id === req.user.id || u.email === req.user.email);
      if (!user) {
        return res.status(404).json({
          success: false,
          error: { code: 'USER_NOT_FOUND', message: 'User account not found.' },
        });
      }
      Object.assign(user, updates);
      memoryDb.users.set(user.email, user);
      const { password: _, ...userSafe } = user;
      return res.json({ success: true, data: { user: userSafe } });
    }

    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'User account not found.' },
      });
    }
    const subscription = await Subscription.findOne({ userId: user._id });
    return res.json({ success: true, data: { user: safeUser(user, subscription) } });
  } catch (err) {
    console.error('[UpdatePreferences Error]:', err);
    res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to update user profile.' },
    });
  }
}

