import React from 'react';
import { ShieldCheck, Mail, User, Smartphone, Lock, Sparkles, Sun, Moon } from 'lucide-react';

export const AuthVisualizer = ({
  focusedField = 'name',
  formData = { name: '', email: '', phone: '', password: '' },
  isSuccess = false,
  theme = 'dark',
  onToggleTheme,
}) => {
  const calculateStrength = (pass = '') => {
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return Math.min(score, 4);
  };

  const passScore = calculateStrength(formData.password);
  const strengthLabels = ['Too Short', 'Weak', 'Moderate', 'Strong', 'Ultra Secure'];
  const strengthColors = ['bg-[#2a2a2a]', 'bg-rose-500', 'bg-amber-500', 'bg-[#D6FF3F]', 'bg-[#D6FF3F]'];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-8 sm:p-12 overflow-hidden select-none bg-var(--bg-secondary) border-r border-var(--border-subtle)">
      {/* Top Bar: Solid Black Logo + Theme Toggle */}
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#000000] border border-[#2a2a2a] flex items-center justify-center text-[#D6FF3F] font-bold text-sm shadow-md transition-transform duration-300 hover:scale-105">
            ✦
          </div>
          <div>
            <span className="text-[#f2f2f2] font-bold text-base tracking-wide">AI</span>
            <span className="block text-xs text-[#999999]">Your intelligent workspace</span>
          </div>
        </div>

        {/* Theme Toggle Button */}
        {onToggleTheme && (
          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-[#2a2a2a] bg-[#171717] text-[#999999] hover:text-[#f2f2f2] hover:border-[#3A3933] transition-all cursor-pointer flex items-center justify-center active:scale-95"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#EAB308] transition-transform duration-300 rotate-0 hover:rotate-90" />
            ) : (
              <Moon className="w-4 h-4 text-[#D6FF3F] transition-transform duration-300" />
            )}
          </button>
        )}
      </div>

      {/* Center Interactive Visualizer */}
      <div className="relative z-10 w-full max-w-sm aspect-square flex items-center justify-center my-auto">
        {isSuccess ? (
          <div className="flex flex-col items-center text-center animate-fadeIn space-y-4">
            <div className="w-20 h-20 rounded-xl bg-[#000000] border border-[#D6FF3F]/60 flex items-center justify-center text-[#D6FF3F] text-2xl font-bold shadow-lg animate-bounce">
              ✦
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-bold text-[#f2f2f2]">Welcome to AI Workspace</h4>
              <p className="text-xs text-[#999999] max-w-xs">Initializing your personalized workspace...</p>
            </div>
          </div>
        ) : focusedField === 'name' ? (
          <div className="flex flex-col items-center text-center space-y-5 animate-fadeIn">
            {/* Animated User Avatar Card */}
            <div className="w-44 h-44 rounded-2xl bg-[#171717] border border-[#2a2a2a] flex flex-col items-center justify-center p-5 shadow-xl transition-all duration-300 hover:border-[#D6FF3F]/40 group">
              <div className="relative mb-3">
                <div className="w-16 h-16 rounded-xl bg-[#000000] border border-[#2a2a2a] flex items-center justify-center text-[#D6FF3F] shadow-inner transition-transform duration-300 group-hover:scale-110">
                  <User className="w-8 h-8 animate-pulse" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6FF3F] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D6FF3F]"></span>
                </span>
              </div>

              <span className="text-xs font-mono text-[#999999] uppercase tracking-wider mb-1">
                Full Name
              </span>
              <span className="text-sm font-bold text-[#f2f2f2] truncate max-w-[140px] px-2 py-0.5 rounded bg-[#0f0f0f] border border-[#2a2a2a]">
                {formData.name.trim() || 'John Doe'}
              </span>
            </div>

            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#D6FF3F]/10 border border-[#D6FF3F]/30 text-[#D6FF3F]">
                e.g. John Doe
              </span>
              <p className="text-xs text-[#999999] max-w-xs">
                Personalized workspace identity for your account.
              </p>
            </div>
          </div>
        ) : focusedField === 'email' ? (
          <div className="flex flex-col items-center text-center space-y-5 animate-fadeIn">
            {/* Animated Email Card */}
            <div className="w-56 h-44 rounded-2xl bg-[#171717] border border-[#2a2a2a] flex flex-col items-center justify-center p-5 shadow-xl transition-all duration-300 hover:border-[#D6FF3F]/40 group">
              <div className="relative mb-3">
                <div className="w-16 h-16 rounded-xl bg-[#000000] border border-[#2a2a2a] flex items-center justify-center text-[#D6FF3F] shadow-inner transition-transform duration-300 group-hover:scale-110">
                  <Mail className="w-8 h-8 animate-pulse" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6FF3F] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D6FF3F]"></span>
                </span>
              </div>

              <span className="text-xs font-mono text-[#999999] uppercase tracking-wider mb-1">
                Email Address
              </span>
              <span className="text-xs font-mono text-[#D6FF3F] truncate max-w-[190px] px-2 py-0.5 rounded bg-[#0f0f0f] border border-[#2a2a2a]">
                {formData.email.trim() || 'john.doe@example.com'}
              </span>
            </div>

            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#D6FF3F]/10 border border-[#D6FF3F]/30 text-[#D6FF3F]">
                e.g. john.doe@example.com
              </span>
              <p className="text-xs text-[#999999] max-w-xs">
                Encrypted authentication and OTP verification dispatch.
              </p>
            </div>
          </div>
        ) : focusedField === 'phone' ? (
          <div className="flex flex-col items-center text-center space-y-5 animate-fadeIn">
            {/* Animated Phone Card */}
            <div className="w-52 h-44 rounded-2xl bg-[#171717] border border-[#2a2a2a] flex flex-col items-center justify-center p-5 shadow-xl transition-all duration-300 hover:border-[#D6FF3F]/40 group">
              <div className="relative mb-3">
                <div className="w-16 h-16 rounded-xl bg-[#000000] border border-[#2a2a2a] flex items-center justify-center text-[#D6FF3F] shadow-inner transition-transform duration-300 group-hover:scale-110">
                  <Smartphone className="w-8 h-8 animate-pulse" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6FF3F] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D6FF3F]"></span>
                </span>
              </div>

              <span className="text-xs font-mono text-[#999999] uppercase tracking-wider mb-1">
                Phone Number
              </span>
              <span className="text-xs font-mono text-[#f2f2f2] truncate max-w-[170px] px-2 py-0.5 rounded bg-[#0f0f0f] border border-[#2a2a2a]">
                {formData.phone.trim() || '+1 (555) 019-2834'}
              </span>
            </div>

            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#D6FF3F]/10 border border-[#D6FF3F]/30 text-[#D6FF3F]">
                e.g. +1 (555) 019-2834
              </span>
              <p className="text-xs text-[#999999] max-w-xs">
                Two-factor security & account recovery contact point.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center space-y-5 animate-fadeIn">
            {/* Animated Password Card */}
            <div className="w-44 h-44 rounded-2xl bg-[#171717] border border-[#2a2a2a] flex flex-col items-center justify-center p-5 shadow-xl transition-all duration-300 hover:border-[#D6FF3F]/40 group">
              <div className="relative mb-3">
                <div className="w-16 h-16 rounded-xl bg-[#000000] border border-[#2a2a2a] flex items-center justify-center text-[#D6FF3F] shadow-inner transition-transform duration-300 group-hover:scale-110">
                  <Lock className="w-8 h-8 animate-pulse" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6FF3F] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D6FF3F]"></span>
                </span>
              </div>

              <span className="text-xs font-mono text-[#999999] uppercase tracking-wider mb-1">
                Password Security
              </span>
              <span className="text-xs font-mono text-[#f2f2f2] font-bold tracking-widest px-2 py-0.5 rounded bg-[#0f0f0f] border border-[#2a2a2a]">
                {formData.password ? '•'.repeat(Math.min(formData.password.length, 10)) : '••••••••'}
              </span>
            </div>

            <div className="w-full max-w-xs space-y-2">
              <div className="flex justify-between text-xs text-[#999999]">
                <span>Security Rating</span>
                <span className="font-semibold text-[#f2f2f2]">
                  {formData.password ? strengthLabels[passScore] : 'Enter Password'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-full rounded-full transition-all duration-300 ${
                      passScore >= step ? strengthColors[passScore] : 'bg-[#2a2a2a]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Privacy Statement */}
      <div className="text-center max-w-xs">
        <p className="text-xs text-[#999999] italic">
          "Privacy first. Your data is isolated, encrypted, and never used to train public models."
        </p>
      </div>
    </div>
  );
};
