import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthService } from '../../services/authService';
import { MatrixRain } from '../../components/common/MatrixRain';
import { ArrowLeft, CheckCircle2, KeyRound, Terminal, AlertCircle, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { SphereDotsLoader } from '../../components/common/SphereDotsLoader';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState('request'); // 'request' | 'reset' | 'success'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const handleRequestCode = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setError('');
    setIsLoading(true);

    try {
      const data = await AuthService.forgotPassword(email.trim());
      setStatusMessage(data.message || 'Verification code sent to your email.');
      setStep('reset');
    } catch (err) {
      setError(err.message || 'Unable to process reset request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError('Enter the 6-digit verification code sent to your email.');
      return;
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
      setError('Password must contain uppercase, lowercase, and a number.');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const data = await AuthService.resetPassword(email.trim(), otp.trim(), newPassword);
      setStatusMessage(data.message || 'Password reset successfully.');
      setStep('success');
    } catch (err) {
      setError(err.message || 'Failed to reset password. Please check your code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-black text-slate-100 font-sans relative overflow-x-hidden select-none">
      {/* Background Matrix Rain Animation */}
      <MatrixRain opacity={0.75} />

      {/* Radial cyber glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#00ff66]/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Card */}
      <div className="w-full max-w-md my-auto relative z-10">
        <div className="mb-3 flex items-center justify-between text-xs font-mono">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-400 hover:text-[#00ff66] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
          </Link>
          <Link
            to="/"
            className="text-zinc-500 hover:text-[#00ff66] transition-colors"
          >
            Return to Home →
          </Link>
        </div>

        <div className="rounded-2xl bg-[#090D0B]/85 backdrop-blur-xl border border-[#00ff66]/30 shadow-[0_0_60px_rgba(0,255,102,0.14)] p-6 sm:p-8 space-y-6">

          {/* Cyber Header Badge */}
          <div className="flex items-center gap-2.5 border-b border-[#00ff66]/20 pb-4">
            <div className="w-8 h-8 rounded-lg bg-black border border-[#00ff66]/60 flex items-center justify-center text-[#00ff66] shadow-[0_0_12px_rgba(0,255,102,0.3)]">
              <KeyRound className="w-4 h-4 text-[#00ff66]" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-[#00ff66] tracking-wider block">
                CHATLY_AI // KEY_RECOVERY
              </span>
              <span className="font-mono text-[10px] text-emerald-400/60 block">
                CREDENTIAL_RECOVERY_PROTOCOL
              </span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300 flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5 font-mono">
                <span className="font-semibold block">[RECOVERY_ERROR]</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* SUCCESS STEP */}
          {step === 'success' ? (
            <div className="text-center space-y-4 py-2">
              <div className="w-14 h-14 rounded-2xl bg-[#00ff66]/10 border border-[#00ff66]/40 text-[#00ff66] flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(0,255,102,0.25)]">
                <CheckCircle2 className="w-8 h-8 text-[#00ff66]" />
              </div>
              <div className="space-y-1.5 font-mono">
                <h2 className="text-xl font-bold text-white">ACCESS KEY RESTORED</h2>
                <p className="text-xs text-zinc-400">
                  Your password has been securely updated. You can now authenticate with your new credentials.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="w-full py-2.5 px-4 rounded-lg bg-[#00ff66] hover:bg-[#00dd55] text-black font-mono font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all cursor-pointer mt-4"
              >
                RETURN TO SIGN IN
              </button>
            </div>
          ) : step === 'reset' ? (
            /* STEP 2: ENTER OTP & NEW PASSWORD */
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-1.5">
                <h1 className="text-xl font-bold text-white tracking-tight font-mono">
                  Enter Recovery Code
                </h1>
                <p className="text-xs text-zinc-400 font-mono">
                  A 6-digit verification code was sent to <span className="text-[#00ff66]">{email}</span>.
                </p>
              </div>

              {statusMessage && (
                <div className="p-2.5 rounded bg-emerald-950/40 border border-emerald-500/30 text-[11px] font-mono text-[#00ff66]">
                  {statusMessage}
                </div>
              )}

              {/* OTP Code */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  6-Digit OTP Code
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full text-center tracking-[0.5em] font-mono text-xl py-2.5 px-4 bg-[#070B09] border border-[#1B2F21] rounded-lg text-[#00ff66] placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                  autoFocus
                />
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  New Access Key (Password)
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Min 8 chars, uppercase, lowercase, number"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-[#070B09] border border-[#1B2F21] rounded-lg px-3.5 py-2.5 pr-10 text-sm text-[#00ff66] font-mono placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-zinc-500 hover:text-[#00ff66] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-lg bg-[#00ff66] hover:bg-[#00dd55] text-black font-mono font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2 text-black">
                    <SphereDotsLoader size="xs" color="#000000" />
                    UPDATING CREDENTIALS...
                  </span>
                ) : (
                  <span>RESET & AUTHORIZE</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setStep('request')}
                className="w-full text-xs font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer pt-1"
              >
                &larr; Try another email address
              </button>
            </form>
          ) : (
            /* STEP 1: REQUEST OTP */
            <form onSubmit={handleRequestCode} className="space-y-4">
              <div className="space-y-1.5">
                <h1 className="text-xl font-bold text-white tracking-tight font-mono">
                  Recover Credentials
                </h1>
                <p className="text-xs text-zinc-400 font-mono">
                  Enter your registered email address to receive a secure password recovery code.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  Registered Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="developer@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#070B09] border border-[#1B2F21] rounded-lg px-3.5 py-2.5 text-sm text-[#00ff66] font-mono placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-lg bg-[#00ff66] hover:bg-[#00dd55] text-black font-mono font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2 text-black">
                    <SphereDotsLoader size="xs" color="#000000" />
                    DISPATCHING RECOVERY CODE...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    SEND RECOVERY CODE
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
