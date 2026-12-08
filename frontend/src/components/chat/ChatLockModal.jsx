import React, { useState, useEffect } from 'react';
import { Lock, ShieldAlert, CheckCircle2, X } from 'lucide-react';
import { Button } from '../common/Button';
import { useChat } from '../../context/ChatContext';
import { ChatService } from '../../services/chatService';

export function ChatLockModal({
  isOpen,
  onClose,
  conversation,
  mode: initialMode,
  onLockSuccess,
  onUnlockSuccess,
}) {
  const { lockChat, unlockChat, removeChatLock } = useChat();
  const [mode, setMode] = useState(initialMode || 'enter_pin');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [otp, setOtp] = useState('');
  const [newPin, setNewPin] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode || (conversation?.isLocked ? 'enter_pin' : 'set_pin'));
      setPin('');
      setConfirmPin('');
      setOtp('');
      setNewPin('');
      setError('');
      setStatusMessage('');
      setIsLoading(false);
    }
  }, [isOpen, initialMode, conversation]);

  useEffect(() => {
    let timer;
    if (cooldownSeconds > 0) {
      timer = setInterval(() => setCooldownSeconds((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  if (!isOpen || !conversation) return null;

  const handleSetPin = async (e) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin)) {
      setError('PIN must be exactly 4 numeric digits.');
      return;
    }
    if (pin !== confirmPin) {
      setError('PINs do not match.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const targetId = conversation.id || conversation._id;
      const res = await lockChat(targetId, pin);
      if (onLockSuccess) onLockSuccess(res?.data);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to lock conversation.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin)) {
      setError('PIN must be exactly 4 numeric digits.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const targetId = conversation.id || conversation._id;
      const res = await unlockChat(targetId, pin);
      if (onUnlockSuccess) onUnlockSuccess(targetId, res?.data?.unlockToken);
      onClose();
    } catch (err) {
      if (err.requiresOtp || err.code === 'OTP_REQUIRED' || err.attemptsLeft <= 0) {
        setError(err.message || 'Maximum 3 attempts exceeded. Security lockdown active! OTP verification required.');
        setMode('reset_pin');
        setCooldownSeconds(60);
      } else {
        setError(err.message || 'Incorrect PIN.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPin = async () => {
    setError('');
    setStatusMessage('');
    setIsLoading(true);
    try {
      const targetId = conversation.id || conversation._id;
      const data = await ChatService.forgotPin(targetId);
      setStatusMessage(data.data?.message || 'OTP sent to your email.');
      setCooldownSeconds(60);
      setMode('reset_pin');
    } catch (err) {
      setError(err.message || 'Failed to send OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPin = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError('OTP must be 6 numeric digits.');
      return;
    }
    if (!/^\d{4}$/.test(newPin)) {
      setError('New PIN must be 4 numeric digits.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const targetId = conversation.id || conversation._id;
      const data = await ChatService.resetPin(targetId, otp, newPin);
      if (onUnlockSuccess) onUnlockSuccess(targetId, data.data?.unlockToken);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to reset PIN.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveLock = async (e) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin)) {
      setError('PIN must be exactly 4 numeric digits.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const targetId = conversation.id || conversation._id;
      const res = await removeChatLock(targetId, pin);
      if (onLockSuccess) onLockSuccess({ ...conversation, isLocked: false });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to remove lock.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md p-6 nexa-surface border nexa-border rounded-2xl shadow-2xl space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 nexa-text-muted hover:nexa-text-primary rounded-lg hover:bg-neutral-500/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold nexa-text-primary">
              {mode === 'set_pin' && 'Lock Conversation'}
              {mode === 'enter_pin' && 'Private Conversation'}
              {mode === 'reset_pin' && 'Reset Chat PIN'}
              {mode === 'remove_lock' && 'Remove Chat Lock'}
            </h2>
            <p className="text-xs nexa-text-muted truncate max-w-[260px]">{conversation.title || 'Untitled Chat'}</p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {statusMessage && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* SET PIN MODE */}
        {mode === 'set_pin' && (
          <form onSubmit={handleSetPin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono nexa-text-secondary mb-1.5 uppercase tracking-wider">Set 4-Digit PIN</label>
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full text-center tracking-[1em] font-mono text-xl py-2.5 px-4 nexa-input rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-mono nexa-text-secondary mb-1.5 uppercase tracking-wider">Confirm 4-Digit PIN</label>
              <input
                type="password"
                maxLength={4}
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full text-center tracking-[1em] font-mono text-xl py-2.5 px-4 nexa-input rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="button" variant="secondary" size="md" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md" className="flex-1" disabled={isLoading}>
                {isLoading ? 'Locking...' : 'Set PIN & Lock'}
              </Button>
            </div>
          </form>
        )}

        {/* ENTER PIN MODE */}
        {mode === 'enter_pin' && (
          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="block text-xs font-mono nexa-text-secondary mb-1.5 uppercase tracking-wider">Enter 4-Digit PIN</label>
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full text-center tracking-[1em] font-mono text-xl py-2.5 px-4 nexa-input rounded-xl focus:outline-none focus:border-indigo-500"
                autoFocus
                required
              />
            </div>
            <div className="flex justify-between items-center text-xs">
              <button
                type="button"
                onClick={handleForgotPin}
                className="text-indigo-400 hover:text-indigo-300 transition-colors underline font-mono cursor-pointer"
                disabled={isLoading}
              >
                Forgot PIN?
              </button>
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="button" variant="secondary" size="md" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md" className="flex-1" disabled={isLoading}>
                {isLoading ? 'Unlocking...' : 'Unlock Chat'}
              </Button>
            </div>
          </form>
        )}

        {/* RESET PIN / OTP MODE */}
        {mode === 'reset_pin' && (
          <form onSubmit={handleResetPin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono nexa-text-secondary mb-1.5 uppercase tracking-wider">6-Digit Email OTP</label>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                className="w-full text-center tracking-[0.5em] font-mono text-lg py-2.5 px-4 nexa-input rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-mono nexa-text-secondary mb-1.5 uppercase tracking-wider">New 4-Digit PIN</label>
              <input
                type="password"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full text-center tracking-[1em] font-mono text-xl py-2.5 px-4 nexa-input rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
            <div className="flex justify-between items-center text-xs nexa-text-muted">
              <span>Didn't receive OTP?</span>
              <button
                type="button"
                onClick={handleForgotPin}
                disabled={cooldownSeconds > 0 || isLoading}
                className="text-indigo-400 disabled:text-neutral-600 hover:text-indigo-300 transition-colors font-mono cursor-pointer"
              >
                {cooldownSeconds > 0 ? `Resend in ${cooldownSeconds}s` : 'Resend OTP'}
              </button>
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="button" variant="secondary" size="md" className="flex-1" onClick={() => setMode('enter_pin')}>
                Back
              </Button>
              <Button type="submit" variant="primary" size="md" className="flex-1" disabled={isLoading}>
                {isLoading ? 'Resetting...' : 'Reset & Unlock'}
              </Button>
            </div>
          </form>
        )}

        {/* REMOVE LOCK MODE */}
        {mode === 'remove_lock' && (
          <form onSubmit={handleRemoveLock} className="space-y-4">
            <div>
              <label className="block text-xs font-mono nexa-text-secondary mb-1.5 uppercase tracking-wider">Enter PIN to Remove Lock</label>
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full text-center tracking-[1em] font-mono text-xl py-2.5 px-4 nexa-input rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="button" variant="secondary" size="md" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="secondary" size="md" className="flex-1 text-rose-500 border-rose-500/30 hover:bg-rose-500/10" disabled={isLoading}>
                {isLoading ? 'Removing...' : 'Remove Lock'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
