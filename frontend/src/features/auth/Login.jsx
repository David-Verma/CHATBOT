import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MatrixRain } from '../../components/common/MatrixRain';
import { Eye, EyeOff, ArrowRight, ArrowLeft, Check, ShieldCheck, Terminal, AlertCircle } from 'lucide-react';
import { SphereDotsLoader } from '../../components/common/SphereDotsLoader';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isExiting, setIsExiting] = useState(false);

  const handleNavigateRegister = (e) => {
    e.preventDefault();
    setIsExiting(true);
    setTimeout(() => {
      navigate('/register');
    }, 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      errs.password = 'Password is required';
    }
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsLoading(true);
    setAuthError('');
    try {
      const result = await login(formData.email.trim(), formData.password);
      if (!result?.success) {
        throw new Error(result?.error || 'Authentication failed. Please verify your credentials.');
      }
      setIsSuccess(true);
      setIsExiting(true);
      setTimeout(() => {
        navigate('/chat');
      }, 350);
    } catch (error) {
      setAuthError(error.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-black text-slate-100 font-sans relative overflow-x-hidden select-none">
      {/* Background Matrix Rain Animation */}
      <MatrixRain opacity={0.75} />

      {/* Radial cyber glow in center behind card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#00ff66]/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Main Authentication Terminal Card */}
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
            to="/chat"
            className="text-zinc-500 hover:text-[#00ff66] transition-colors"
          >
            Guest Demo Mode →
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
                  CHATLY_AI // AUTH_TERMINAL
                </span>
                <span className="font-mono text-[10px] text-emerald-400/60 block">
                  SYS_SECURITY_V3.0 :: READY
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#00ff66]/10 border border-[#00ff66]/30">
              <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
              <span className="font-mono text-[10px] text-[#00ff66] uppercase tracking-wider font-semibold">
                SECURE
              </span>
            </div>
          </div>

          {/* Title & Description */}
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              Sign In <span className="text-[#00ff66]">_</span>
            </h1>
            <p className="text-xs text-zinc-400 font-mono">
              Authenticate your identity to access workspace chats, memory, and models.
            </p>
          </div>

          {/* Authentication Error Alert */}
          {authError && (
            <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300 flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5 font-mono">
                <span className="font-semibold block">[AUTH_REJECTED]</span>
                <span>{authError}</span>
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                User Email
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="developer@domain.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#070B09] border border-[#1B2F21] rounded-lg px-3.5 py-2.5 text-sm text-[#00ff66] font-mono placeholder-zinc-600 focus:outline-none focus:border-[#00ff66] focus:ring-1 focus:ring-[#00ff66]/50 shadow-inner transition-all"
              />
              {errors.email && (
                <p className="text-xs font-mono text-rose-400">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-mono font-medium text-emerald-300/80 uppercase tracking-wider">
                  Access Key
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-mono text-emerald-400/80 hover:text-[#00ff66] hover:underline transition-colors"
                >
                  Forgot Key?
                </Link>
              </div>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••••••"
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || isSuccess}
              className="w-full py-2.5 px-4 rounded-lg bg-[#00ff66] hover:bg-[#00dd55] text-black font-mono font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-3 active:scale-[0.99]"
            >
              {isSuccess ? (
                <span className="flex items-center gap-2 text-black">
                  <Check className="w-4 h-4" /> ACCESS GRANTED
                </span>
              ) : isLoading ? (
                <span className="flex items-center gap-2 text-black">
                  <SphereDotsLoader size="xs" color="#000000" />
                  AUTHENTICATING...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  AUTHENTICATE
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="pt-4 border-t border-[#00ff66]/20 text-center font-mono text-xs">
            <span className="text-zinc-500">Need a workspace account? </span>
            <a
              href="/register"
              onClick={handleNavigateRegister}
              className="font-bold text-[#00ff66] hover:underline transition-colors inline-flex items-center gap-1 cursor-pointer group"
            >
              Initialize Access
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
