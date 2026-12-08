import React, { useState, useEffect } from 'react';
import { Lock, ShieldAlert, KeyRound, Mail, CheckCircle2, RefreshCw, ArrowRight, ShieldCheck, Key, AlertTriangle } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { ChatService } from '../../services/chatService';

export const ChatVaultScreen = ({ conversation }) => {
  const { unlockChat } = useChat();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attemptsRemaining, setAttemptsRemaining] = useState(3);
  const [isLockdown, setIsLockdown] = useState(false);

  // OTP Reset mode state
  const [otp, setOtp] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [cooldown, setCooldown] = useState(0);

  const chatId = conversation?.id || conversation?._id;

  // Listen to keyboard digits (0-9, Backspace, Enter)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isLockdown) return;
      if (/^[0-9]$/.test(e.key) && pin.length < 4) {
        setPin((prev) => prev + e.key);
      } else if (e.key === 'Backspace') {
        setPin((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter' && pin.length === 4) {
        submitUnlock(pin);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pin, isLockdown, chatId]);

  // Resend cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const handleKeypadPress = (digit) => {
    if (pin.length < 4) {
      const next = pin + digit;
      setPin(next);
      if (next.length === 4) {
        submitUnlock(next);
      }
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const submitUnlock = async (pinValue) => {
    if (pinValue.length !== 4) return;
    setError('');
    setIsLoading(true);
    try {
      await unlockChat(chatId, pinValue);
    } catch (err) {
      setPin('');
      const left = err.attemptsLeft !== undefined && err.attemptsLeft !== null ? err.attemptsLeft : attemptsRemaining - 1;
      setAttemptsRemaining(left);

      if (err.requiresOtp || err.code === 'OTP_REQUIRED' || left <= 0) {
        setIsLockdown(true);
        setAttemptsRemaining(0);
        setError(err.message || 'Maximum 3 attempts exceeded. Security lockdown active! Verification OTP required.');
        setCooldown(60);
      } else {
        setError(err.message || `Incorrect PIN. ${left} attempt(s) remaining.`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestOTP = async () => {
    setError('');
    setStatusMessage('');
    setIsLoading(true);
    try {
      const data = await ChatService.forgotPin(chatId);
      setStatusMessage(data.data?.message || 'Verification OTP dispatched to your registered email.');
      setCooldown(60);
      setIsLockdown(true);
    } catch (err) {
      setError(err.message || 'Failed to dispatch recovery OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPinSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError('OTP must be exactly 6 digits.');
      return;
    }
    if (!/^\d{4}$/.test(newPin)) {
      setError('New PIN must be exactly 4 digits.');
      return;
    }
    if (newPin !== confirmNewPin) {
      setError('New PIN confirmation does not match.');
      return;
    }

    setError('');
    setIsLoading(true);
    try {
      const data = await ChatService.resetPin(chatId, otp, newPin);
      setStatusMessage('PIN reset successfully! Decrypting vault...');
      if (data?.data?.unlockToken) {
        await unlockChat(chatId, newPin);
      }
    } catch (err) {
      setError(err.message || 'Invalid or expired OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 relative select-none overflow-y-auto">
      {/* Background Cyber Glow Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00FF66]/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-md my-auto relative z-10 space-y-6">
        {/* Holographic Vault Shield */}
        <div className="rounded-2xl bg-[#090D0B]/90 backdrop-blur-2xl border border-[#00FF66]/30 shadow-[0_0_50px_rgba(0,255,102,0.15)] p-6 sm:p-8 space-y-6 text-center">
          
          {/* Header Vault Badge */}
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-black border border-[#00FF66]/60 flex items-center justify-center text-[#00FF66] shadow-[0_0_25px_rgba(0,255,102,0.35)]">
                <Lock className={`w-8 h-8 ${isLockdown ? 'text-rose-400 animate-pulse' : 'text-[#00FF66]'}`} />
              </div>
              <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-black flex items-center justify-center ${
                isLockdown ? 'bg-rose-500' : 'bg-[#00FF66]'
              }`} />
            </div>

            <div>
              <span className="font-mono text-xs text-[#00FF66] tracking-widest uppercase font-bold block">
                {isLockdown ? 'LOCKDOWN ACTIVE // OTP REQUIRED' : 'ENCLAVE SEALED // CHAT VAULT'}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1 truncate max-w-[320px] mx-auto">
                {conversation?.title || 'Private Conversation'}
              </h2>
              <p className="text-xs text-zinc-400 font-mono mt-1">
                {isLockdown
                  ? 'Maximum 3 failed attempts reached. Provide Email OTP to unlock.'
                  : 'Zero-Knowledge Obfuscation active. Enter 4-digit PIN to decrypt messages.'}
              </p>
            </div>
          </div>

          {/* Alert Messages */}
          {error && (
            <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2.5 font-mono text-left animate-fadeIn">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {statusMessage && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-start gap-2.5 font-mono text-left animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* NORMAL PIN MODE */}
          {!isLockdown ? (
            <div className="space-y-6">
              {/* Attempt Gauge */}
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#070B09] border border-[#1B2F21] text-[11px] font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00FF66]" />
                  Defense Protocol:
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3].map((step) => {
                    const isPassed = 3 - attemptsRemaining >= step;
                    return (
                      <span
                        key={step}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          isPassed
                            ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
                            : 'bg-[#00FF66] shadow-[0_0_6px_#00FF66]'
                        }`}
                      />
                    );
                  })}
                  <span className={`ml-1 font-bold ${attemptsRemaining <= 1 ? 'text-rose-400 animate-pulse' : 'text-[#00FF66]'}`}>
                    {attemptsRemaining} / 3 Attempts
                  </span>
                </div>
              </div>

              {/* 4-Digit Display Indicator */}
              <div className="flex items-center justify-center gap-3">
                {[0, 1, 2, 3].map((index) => {
                  const isFilled = pin.length > index;
                  return (
                    <div
                      key={index}
                      className={`w-12 h-14 rounded-xl border flex items-center justify-center transition-all ${
                        isFilled
                          ? 'border-[#00FF66] bg-[#00FF66]/15 shadow-[0_0_15px_rgba(0,255,102,0.3)] text-[#00FF66] text-2xl font-bold'
                          : 'border-[#1B2F21] bg-[#070B09] text-zinc-600'
                      }`}
                    >
                      {isFilled ? '●' : '○'}
                    </div>
                  );
                })}
              </div>

              {/* Interactive Keypad */}
              <div className="grid grid-cols-3 gap-2.5 max-w-[280px] mx-auto pt-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleKeypadPress(digit.toString())}
                    disabled={isLoading}
                    className="h-12 rounded-xl bg-[#0E1511] border border-[#1B2F21] hover:border-[#00FF66]/60 hover:bg-[#00FF66]/10 text-white font-mono font-bold text-lg transition-all active:scale-95 cursor-pointer shadow-sm disabled:opacity-40"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPin('')}
                  disabled={isLoading || pin.length === 0}
                  className="h-12 rounded-xl bg-[#140E0E] border border-rose-900/30 hover:border-rose-500/60 text-rose-400 font-mono text-xs transition-all active:scale-95 cursor-pointer disabled:opacity-30"
                >
                  CLEAR
                </button>
                <button
                  type="button"
                  onClick={() => handleKeypadPress('0')}
                  disabled={isLoading}
                  className="h-12 rounded-xl bg-[#0E1511] border border-[#1B2F21] hover:border-[#00FF66]/60 hover:bg-[#00FF66]/10 text-white font-mono font-bold text-lg transition-all active:scale-95 cursor-pointer shadow-sm disabled:opacity-40"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={handleBackspace}
                  disabled={isLoading || pin.length === 0}
                  className="h-12 rounded-xl bg-[#0E1511] border border-[#1B2F21] hover:border-zinc-400 text-zinc-400 font-mono text-xs transition-all active:scale-95 cursor-pointer disabled:opacity-30"
                >
                  ⌫
                </button>
              </div>

              {/* Bottom Options */}
              <div className="pt-2 border-t border-[#1B2F21] flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500">Keyboard input enabled</span>
                <button
                  type="button"
                  onClick={handleRequestOTP}
                  disabled={isLoading}
                  className="text-emerald-400 hover:text-[#00FF66] transition-colors underline cursor-pointer"
                >
                  Forgot PIN?
                </button>
              </div>
            </div>
          ) : (
            /* LOCKDOWN / OTP RECOVERY MODE */
            <form onSubmit={handleResetPinSubmit} className="space-y-4 text-left">
              <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2 font-mono">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Defense protocol engaged: 3 failed attempts triggered email lockdown. Enter the 6-digit OTP sent to your email to reset your PIN.
                </span>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-300 uppercase tracking-wider mb-1.5">
                  6-Digit Email Verification Code (OTP)
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  required
                  autoFocus
                  className="w-full text-center tracking-[0.5em] font-mono text-lg py-2.5 px-4 bg-[#070B09] border border-[#1B2F21] rounded-xl text-[#00FF66] focus:outline-none focus:border-[#00FF66] shadow-inner"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    New 4-Digit PIN
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="••••"
                    required
                    className="w-full text-center tracking-[0.5em] font-mono text-base py-2 px-3 bg-[#070B09] border border-[#1B2F21] rounded-xl text-white focus:outline-none focus:border-[#00FF66]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    Confirm PIN
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={confirmNewPin}
                    onChange={(e) => setConfirmNewPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="••••"
                    required
                    className="w-full text-center tracking-[0.5em] font-mono text-base py-2 px-3 bg-[#070B09] border border-[#1B2F21] rounded-xl text-white focus:outline-none focus:border-[#00FF66]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono pt-1">
                <span className="text-zinc-500">Didn't get the code?</span>
                <button
                  type="button"
                  onClick={handleRequestOTP}
                  disabled={cooldown > 0 || isLoading}
                  className="text-emerald-400 hover:text-[#00FF66] disabled:text-zinc-600 transition-colors cursor-pointer"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#00FF66] hover:bg-[#00dd55] text-black font-mono font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
              >
                {isLoading ? (
                  <span>AUTHENTICATING OTP...</span>
                ) : (
                  <>
                    <span>RESET PIN & UNLOCK VAULT</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
