import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MatrixRain } from '../../components/common/MatrixRain';
import { Eye, EyeOff, ArrowRight, ArrowLeft, Check, Terminal, AlertCircle, KeyRound, CheckCircle2 } from 'lucide-react';
import { SphereDotsLoader } from '../../components/common/SphereDotsLoader';

export const Register = () => {
  const navigate = useNavigate();
  const { register, verifyOTP, resendOTP } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const [verificationStep, setVerificationStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [serverError, setServerError] = useState('');
  const [resendMessage, setResendMessage] = useState('');

  const handleNavigateSignIn = (e) => {
    e.preventDefault();
    setIsExiting(true);
    setTimeout(() => {
      navigate('/login');
    }, 250);
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full identity name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    }
    if (!formData.password) {
      errs.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errs.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errs.password = 'Must contain uppercase, lowercase, and a number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setServerError('');
    setResendMessage('');
    try {
      const result = await register(formData);
      if (!result?.requiresVerification) {
        throw new Error('Verification sequence could not be initiated.');
      }
      if (result?.devOtp) {
        setResendMessage(`Verification code sent! (Dev preview code: ${result.devOtp})`);
      }
      setVerificationStep(true);
    } catch (error) {
      setServerError(error.message || 'Unable to initialize account.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setServerError('Enter the 6-digit verification code sent to your email.');
      return;
    }

    setIsLoading(true);
    setServerError('');
    try {
      const result = await verifyOTP(formData.email.trim(), otp);
      if (!result?.token) {
        throw new Error('Verification failed.');
      }
      setIsSuccess(true);
      setIsExiting(true);
      setTimeout(() => {
        navigate('/onboarding');
      }, 350);
    } catch (error) {
      setServerError(error.message || 'Invalid or expired verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    setServerError('');
    setResendMessage('');
    try {
      const result = await resendOTP(formData.email.trim());
      setResendMessage(
        result?.devOtp
          ? `A new code was dispatched! (Dev preview code: ${result.devOtp})`
          : 'A new verification code has been dispatched to your email (check your Spam/Junk folder).'
      );
    } catch (error) {
      setServerError(error.message || 'Unable to resend verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-black text-slate-100 font-sans relative overflow-x-hidden select-none">
      {/* Background Matrix Rain Animation */}
      <MatrixRain opacity={0.75} />

      {/* Radial cyber glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] bg-[#00ff66]/10 rounded-full blur-[130px] pointer-events-none z-0" />

      {/* Main Registration Terminal Card */}
      <div
        className={`w-full max-w-md my-auto relative z-10 transition-all duration-300 ${
          isExiting ? 'opacity-0 scale-95 translate-y-2' : 'opacity-100 scale-100 translate-y-0'
        }`}
      >
        <div className="mb-3 flex items-center justify-between text-xs font-mono">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-[#00ff66] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
          <Link
            to="/login"
            className="text-zinc-500 hover:text-[#00ff66] transition-colors"
          >
            Already have an account? Sign In →
          </Link>
        </div>

        <div className="rounded-2xl bg-[#090D0B]/85 backdrop-blur-xl border border-[#00ff66]/30 shadow-[0_0_60px_rgba(0,255,102,0.14)] p-6 sm:p-8 space-y-6">
          {/* Cyber Header Badge */}
          <div className="flex items-center justify-between border-b border-[#00ff66]/20 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-black border border-[#00ff66]/60 flex items-center justify-center text-[#00ff66] shadow-[0_0_12px_rgba(0,255,102,0.3)]">
                <Terminal className="w-4 h-4 text-[#00ff66]" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold text-[#00ff66] tracking-wider block">
                  CHATLY_AI // ENROLLMENT
                </span>
                <span className="font-mono text-[10px] text-emerald-400/60 block">
                  {verificationStep ? 'STEP_02 :: OTP_VERIFICATION' : 'STEP_01 :: PROFILE_SETUP'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#00ff66]/10 border border-[#00ff66]/30">
              <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
              <span className="font-mono text-[10px] text-[#00ff66] uppercase tracking-wider font-semibold">
                ACTIVE
              </span>
            </div>
          </div>

          {/* Title & Status */}
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              {verificationStep ? 'Verify Email' : 'Create Identity'}{' '}
              <span className="text-[#00ff66]">_</span>
            </h1>
            <p className="text-xs text-zinc-400 font-mono">
              {verificationStep
                ? `Enter the 6-digit code dispatched to ${formData.email} (check Inbox or Spam folder)`
                : 'Configure your credentials to initialize isolated workspace.'}
            </p>
          </div>

          {/* Error Alert */}
          {serverError && (
            <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300 flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5 font-mono">
                <span className="font-semibold block">[ENROLLMENT_ERROR]</span>
                <span>{serverError}</span>
              </div>
            </div>
          )}

          {/* STEP 2: OTP Verification Form */}
          {verificationStep ? (
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  Verification Code (OTP)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  autoFocus
                  required
                  className="w-full text-center tracking-[0.5em] font-mono text-xl py-3 px-4 bg-[#070B09] border border-[#1B2F21] rounded-lg text-[#00ff66] placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full py-2.5 px-4 rounded-lg bg-[#00ff66] hover:bg-[#00dd55] text-black font-mono font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-3 active:scale-[0.99]"
              >
                {isSuccess ? (
                  <span className="flex items-center gap-2 text-black">
                    <Check className="w-4 h-4" /> VERIFIED // INITIALIZING
                  </span>
                ) : isLoading ? (
                  <span className="flex items-center gap-2 text-black">
                    <SphereDotsLoader size="xs" color="#000000" />
                    CONFIRMING CODE...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    CONFIRM VERIFICATION
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </button>

              <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-[#00ff66]/15">
                <button
                  type="button"
                  onClick={() => setVerificationStep(false)}
                  className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
                >
                  &larr; Edit Details
                </button>
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={isLoading}
                  className="text-emerald-400 hover:text-[#00ff66] hover:underline transition-colors cursor-pointer"
                >
                  Resend Code
                </button>
              </div>

              <p className="text-[11px] text-zinc-500 font-mono text-center pt-0.5">
                Didn't see the email? Please check your <span className="text-emerald-400">Spam / Junk</span> folder.
              </p>

              {resendMessage && (
                <div className="p-2.5 rounded bg-emerald-950/40 border border-emerald-500/30 text-[11px] font-mono text-[#00ff66] text-center flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {resendMessage}
                </div>
              )}
            </form>
          ) : (
            /* STEP 1: Registration Form */
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Alex Mercer"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#070B09] border border-[#1B2F21] rounded-lg px-3.5 py-2.5 text-sm text-[#00ff66] font-mono placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                />
                {errors.name && (
                  <p className="text-xs font-mono text-rose-400">{errors.name}</p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#070B09] border border-[#1B2F21] rounded-lg px-3.5 py-2.5 text-sm text-[#00ff66] font-mono placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                />
                {errors.email && (
                  <p className="text-xs font-mono text-rose-400">{errors.email}</p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#070B09] border border-[#1B2F21] rounded-lg px-3.5 py-2.5 text-sm text-[#00ff66] font-mono placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                />
                {errors.phone && (
                  <p className="text-xs font-mono text-rose-400">{errors.phone}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  Access Key (Password)
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Min 8 chars, Aa1"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-[#070B09] border border-[#1B2F21] rounded-lg px-3.5 py-2.5 pr-10 text-sm text-[#00ff66] font-mono placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 text-zinc-500 hover:text-[#00ff66] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs font-mono text-rose-400">{errors.password}</p>
                )}
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2 pt-1 font-mono">
                <input
                  type="checkbox"
                  id="terms"
                  defaultChecked
                  required
                  className="mt-0.5 rounded border-[#1B2F21] bg-[#070B09] text-[#00ff66] focus:ring-0 focus:ring-offset-0"
                />
                <label htmlFor="terms" className="text-[11px] text-zinc-400 leading-normal">
                  I agree to system Security Protocols and Workspace Terms.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-lg bg-[#00ff66] hover:bg-[#00dd55] text-black font-mono font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-3 active:scale-[0.99]"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2 text-black">
                    <SphereDotsLoader size="xs" color="#000000" />
                    INITIALIZING ACCOUNT...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    REQUEST VERIFICATION OTP
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </button>
            </form>
          )}

          {/* Footer Navigation */}
          <div className="pt-4 border-t border-[#00ff66]/20 text-center font-mono text-xs">
            <span className="text-zinc-500">Already registered? </span>
            <a
              href="/login"
              onClick={handleNavigateSignIn}
              className="font-bold text-[#00ff66] hover:underline transition-colors inline-flex items-center gap-1 cursor-pointer group"
            >
              Sign In
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
