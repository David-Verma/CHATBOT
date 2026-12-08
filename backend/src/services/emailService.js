import nodemailer from 'nodemailer';
import { ENV } from '../config/env.js';

// ────────────────────────────────────────────
// Nodemailer transporter using Gmail App Password
// ────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: (ENV.EMAIL_USER || '').trim(),
    pass: (ENV.EMAIL_PASS || '').trim(),
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Verify connection on startup (non-fatal)
transporter.verify((error) => {
  if (error) {
    console.warn('[Email Service] SMTP connection warning:', error.message);
  } else {
    console.log('[Email Service] SMTP connection verified. Ready to send.');
  }
});

// ────────────────────────────────────────────
// Generate 6-digit OTP
// ────────────────────────────────────────────
export function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ────────────────────────────────────────────
// OTP Email Template
// ────────────────────────────────────────────
function otpEmailTemplate(name, otp) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Verify your NEXA AI account</title>
    </head>
    <body style="margin:0;padding:0;background:#080C14;font-family:'Segoe UI',Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#080C14;padding:40px 0;">
        <tr>
          <td align="center">
            <table width="560" cellpadding="0" cellspacing="0" style="background:#0E1019;border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;">
              
              <!-- Header -->
              <tr>
                <td style="padding:32px 40px 24px;text-align:center;background:linear-gradient(135deg,#0E1019 0%,#151A28 100%);border-bottom:1px solid rgba(255,255,255,0.06);">
                  <div style="display:inline-flex;align-items:center;gap:10px;">
                    <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#22D3EE,#818CF8,#A78BFA);display:inline-block;"></div>
                    <span style="font-size:22px;font-weight:700;color:#FFFFFF;letter-spacing:-0.5px;">NEXA AI</span>
                  </div>
                  <p style="margin:8px 0 0;font-size:13px;color:#64748B;">Your Intelligent Workspace</p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding:36px 40px;">
                  <h2 style="margin:0 0 12px;font-size:20px;color:#F1F5F9;font-weight:600;">
                    Verify your email address
                  </h2>
                  <p style="margin:0 0 28px;font-size:15px;color:#94A3B8;line-height:1.6;">
                    Hi <strong style="color:#E2E8F0;">${name}</strong>, welcome to NEXA AI! 
                    Use the verification code below to complete your signup. 
                    This code expires in <strong style="color:#22D3EE;">10 minutes</strong>.
                  </p>

                  <!-- OTP Box -->
                  <div style="text-align:center;margin:0 0 28px;">
                    <div style="display:inline-block;background:#151A28;border:1px solid rgba(99,102,241,0.4);border-radius:12px;padding:24px 48px;">
                      <span style="font-size:38px;font-weight:700;letter-spacing:12px;color:#818CF8;font-family:monospace;">${otp}</span>
                    </div>
                  </div>

                  <p style="margin:0 0 8px;font-size:13px;color:#475569;text-align:center;">
                    If you did not create a NEXA AI account, you can safely ignore this email.
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding:20px 40px;background:#080C14;border-top:1px solid rgba(255,255,255,0.05);text-align:center;">
                  <p style="margin:0;font-size:12px;color:#334155;">
                    &copy; ${new Date().getFullYear()} NEXA AI &bull; All rights reserved.
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

// ────────────────────────────────────────────
// Send OTP Email
// ────────────────────────────────────────────
export async function sendOTPEmail(toEmail, toName, otp) {
  const cleanEmail = (toEmail || '').trim().toLowerCase();
  const mailOptions = {
    from: `"NEXA AI Support" <${ENV.EMAIL_USER}>`,
    to: cleanEmail,
    replyTo: ENV.EMAIL_USER,
    subject: `${otp} is your NEXA AI verification code`,
    html: otpEmailTemplate(toName || 'User', otp),
    text: `Your NEXA AI verification code is: ${otp}. It expires in 10 minutes. If you did not request this, please ignore this email.`,
    headers: {
      'X-Priority': '1 (Highest)',
      'X-MSMail-Priority': 'High',
      'Importance': 'High',
    },
  };

  // Immediate terminal visibility for testing/debugging
  console.log('\n======================================================');
  console.log(`[Email Service] 📧 DISPATCHING OTP TO: ${cleanEmail}`);
  console.log(`[Email Service] 🔑 OTP CODE: ${otp} (valid for 10 min)`);
  console.log('======================================================\n');

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`[Email] OTP sent to ${cleanEmail} — MessageId: ${info.messageId}`);
    return { success: true, messageId: info.messageId, otp };
  } catch (error) {
    console.error('[Email] Failed to send OTP:', error.message);
    throw new Error('Failed to send verification email. Please try again.');
  }
}

// ────────────────────────────────────────────
// Welcome Email (called after successful verification)
// ────────────────────────────────────────────
export async function sendWelcomeEmail(toEmail, toName) {
  const mailOptions = {
    from: `"NEXA AI" <${ENV.EMAIL_USER}>`,
    to: toEmail,
    subject: `Welcome to NEXA AI — Your intelligent workspace is ready`,
    html: `
      <!DOCTYPE html><html><body style="background:#080C14;font-family:'Segoe UI',Arial,sans-serif;color:#94A3B8;padding:40px;">
        <div style="max-width:560px;margin:0 auto;background:#0E1019;border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;">
          <div style="padding:32px 40px;text-align:center;border-bottom:1px solid rgba(255,255,255,0.06);">
            <span style="font-size:22px;font-weight:700;color:#FFFFFF;">NEXA AI</span>
          </div>
          <div style="padding:36px 40px;">
            <h2 style="color:#F1F5F9;margin:0 0 16px;">Welcome aboard, ${toName}! 🎉</h2>
            <p style="line-height:1.7;margin:0 0 20px;">
              Your account has been successfully verified. You're all set to start using NEXA AI — 
              your intelligent workspace for smarter conversations, research, and productivity.
            </p>
            <p style="color:#64748B;font-size:13px;">— The NEXA AI Team</p>
          </div>
        </div>
      </body></html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (e) {
    console.warn('[Email] Welcome email failed (non-critical):', e.message);
  }
}

// ────────────────────────────────────────────
// Password Reset Email
// ────────────────────────────────────────────
export async function sendPasswordResetEmail(toEmail, toName, otp) {
  const mailOptions = {
    from: `"NEXA AI" <${ENV.EMAIL_USER}>`,
    to: toEmail,
    subject: `${otp} is your NEXA AI password reset code`,
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>Reset your NEXA AI password</title>
      </head>
      <body style="margin:0;padding:0;background:#080C14;font-family:'Segoe UI',Arial,sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background:#080C14;padding:40px 0;">
          <tr>
            <td align="center">
              <table width="560" cellpadding="0" cellspacing="0" style="background:#0E1019;border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;">
                <tr>
                  <td style="padding:32px 40px 24px;text-align:center;background:linear-gradient(135deg,#0E1019 0%,#151A28 100%);border-bottom:1px solid rgba(255,255,255,0.06);">
                    <span style="font-size:22px;font-weight:700;color:#FFFFFF;letter-spacing:-0.5px;">NEXA AI</span>
                    <p style="margin:8px 0 0;font-size:13px;color:#64748B;">Password Reset Request</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:36px 40px;">
                    <h2 style="margin:0 0 12px;font-size:20px;color:#F1F5F9;font-weight:600;">
                      Reset your password
                    </h2>
                    <p style="margin:0 0 28px;font-size:15px;color:#94A3B8;line-height:1.6;">
                      Hi <strong style="color:#E2E8F0;">${toName}</strong>, we received a request to reset your password. Use the verification code below to authorize the password change. This code expires in <strong style="color:#00FF66;">10 minutes</strong>.
                    </p>
                    <div style="text-align:center;margin:0 0 28px;">
                      <div style="display:inline-block;background:#151A28;border:1px solid rgba(0,255,102,0.4);border-radius:12px;padding:24px 48px;">
                        <span style="font-size:38px;font-weight:700;letter-spacing:12px;color:#00FF66;font-family:monospace;">${otp}</span>
                      </div>
                    </div>
                    <p style="margin:0;font-size:13px;color:#475569;text-align:center;">
                      If you did not request this, please secure your account immediately.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 40px;background:#080C14;border-top:1px solid rgba(255,255,255,0.05);text-align:center;">
                    <p style="margin:0;font-size:12px;color:#334155;">
                      &copy; ${new Date().getFullYear()} NEXA AI &bull; All rights reserved.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
    text: `Your NEXA AI password reset code is: ${otp}. It expires in 10 minutes.`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`[Email] Password reset OTP sent to ${toEmail} — MessageId: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('[Email] Failed to send password reset OTP:', error.message);
    throw new Error('Failed to send password reset email. Please try again.');
  }
}

