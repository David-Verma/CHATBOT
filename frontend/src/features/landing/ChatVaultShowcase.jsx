import React, { useState, useEffect } from 'react';
import {
  Lock,
  Unlock,
  ShieldCheck,
  ShieldAlert,
  KeyRound,
  Mail,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Play,
  RotateCcw,
  Zap,
  Fingerprint,
} from 'lucide-react';

export const ChatVaultShowcase = () => {
  // Demo states: 'locked' | 'attempt_1' | 'attempt_2' | 'lockdown_otp' | 'unlocked'
  const [demoState, setDemoState] = useState('locked');
  const [simulatedPin, setSimulatedPin] = useState('');
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-play demo cycle when isPlaying is true
  useEffect(() => {
    if (!isPlaying) return;

    const sequence = [
      { state: 'locked', pin: '', delay: 3500 },
      { state: 'attempt_1', pin: '12', delay: 1800 },
      { state: 'attempt_2', pin: '984', delay: 2000 },
      { state: 'lockdown_otp', pin: '', delay: 4000 },
      { state: 'unlocked', pin: '1337', delay: 3500 },
    ];

    let currentIndex = sequence.findIndex((s) => s.state === demoState);
    if (currentIndex === -1) currentIndex = 0;

    const timer = setTimeout(() => {
      const nextIndex = (currentIndex + 1) % sequence.length;
      setDemoState(sequence[nextIndex].state);
      setSimulatedPin(sequence[nextIndex].pin);
    }, sequence[currentIndex].delay);

    return () => clearTimeout(timer);
  }, [demoState, isPlaying]);

  const handleSelectState = (state, pin = '') => {
    setIsPlaying(false);
    setDemoState(state);
    setSimulatedPin(pin);
  };

  return (
    <section id="chat-vault" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#292925] relative">
      {/* Background ambient cyber glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00FF66]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#090D0B] border border-[#00FF66]/30 text-xs font-mono text-[#00FF66]">
          <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse" />
          <span>MILITARY-GRADE PRIVACY // HARDENED CHAT LOCK</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#F2F0EA] tracking-tight">
          Quantum Chat Lock & Privacy Vault
        </h2>

        <p className="text-sm sm:text-base text-[#A7A59D] leading-relaxed">
          Zero-knowledge cloaking for sensitive discussions. Lock confidential threads behind a 4-digit hardware-grade PIN. After 3 failed attempts, the vault initiates automatic lockdown requiring Email OTP verification.
        </p>
      </div>

      {/* VIDEO-STYLE INTERACTIVE TERMINAL SIMULATION */}
      <div className="w-full rounded-2xl bg-[#090D0B] border border-[#1B2F21] shadow-[0_0_60px_rgba(0,255,102,0.12)] overflow-hidden relative z-10 mb-16">
        {/* Terminal Video Player Chrome Header */}
        <div className="h-11 bg-[#050806] border-b border-[#1B2F21] px-4 flex items-center justify-between font-mono text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="ml-3 text-zinc-300 font-bold hidden sm:inline">
              VAULT_DEFENSE_PROTOCOL.mp4
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-[#00FF66] text-[10px] uppercase font-bold">
              LIVE SIMULATION
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#111A14] hover:bg-[#1B2F21] text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <span className="w-2 h-2 rounded-sm bg-[#00FF66] animate-pulse" />
                  <span>AUTOPLAYING</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-[#00FF66]" />
                  <span>PLAY DEMO</span>
                </>
              )}
            </button>
            <span className="text-[#00FF66] hidden md:inline">ENCRYPTION: SHA-256</span>
          </div>
        </div>

        {/* Video Canvas / Vault Viewport */}
        <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0A120D] via-[#070B09] to-[#040605]">
          
          {/* Left Column: Holographic Rotating Lock Mechanism */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center relative py-6">
            <div className="relative w-56 h-56 flex items-center justify-center">
              {/* Concentric Rotating Cyber Rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#00FF66]/30 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-dotted border-[#00FF66]/40 animate-[spin_12s_linear_infinite_reverse]" />
              <div className="absolute inset-8 rounded-full border border-[#00FF66]/20" />
              
              {/* Glowing Ambient Core */}
              <div
                className={`w-32 h-32 rounded-full flex flex-col items-center justify-center transition-all duration-500 shadow-2xl ${
                  demoState === 'unlocked'
                    ? 'bg-emerald-500/20 border-2 border-emerald-400 shadow-[0_0_50px_rgba(16,185,129,0.5)] text-emerald-300'
                    : demoState === 'lockdown_otp'
                    ? 'bg-rose-500/20 border-2 border-rose-500 shadow-[0_0_50px_rgba(244,63,94,0.5)] text-rose-400'
                    : 'bg-black/80 border-2 border-[#00FF66] shadow-[0_0_40px_rgba(0,255,102,0.35)] text-[#00FF66]'
                }`}
              >
                {demoState === 'unlocked' ? (
                  <Unlock className="w-12 h-12 text-emerald-400 animate-bounce" />
                ) : demoState === 'lockdown_otp' ? (
                  <ShieldAlert className="w-12 h-12 text-rose-400 animate-pulse" />
                ) : (
                  <Lock className="w-12 h-12 text-[#00FF66]" />
                )}
                <span className="text-[10px] font-mono tracking-widest uppercase font-bold mt-1">
                  {demoState === 'unlocked'
                    ? 'DECRYPTED'
                    : demoState === 'lockdown_otp'
                    ? 'LOCKDOWN'
                    : 'SEALED'}
                </span>
              </div>
            </div>

            {/* Live Status Indicator */}
            <div className="mt-4 font-mono text-xs text-zinc-400 flex items-center gap-2">
              <span className="text-zinc-500">Security Gate:</span>
              <span className={`font-bold uppercase ${
                demoState === 'unlocked' ? 'text-emerald-400' : demoState === 'lockdown_otp' ? 'text-rose-400' : 'text-[#00FF66]'
              }`}>
                {demoState === 'unlocked'
                  ? 'Session Granted (1h JWT Token)'
                  : demoState === 'lockdown_otp'
                  ? '3/3 Fails ➔ OTP Verification Active'
                  : 'Zero-Knowledge Guard Active'}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive State Display */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step Selection Buttons */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <button
                onClick={() => handleSelectState('locked')}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  demoState === 'locked'
                    ? 'bg-[#00FF66] text-black font-bold border-[#00FF66]'
                    : 'bg-[#0F1813] text-zinc-400 border-[#1B2F21] hover:text-white'
                }`}
              >
                1. Cloaked State
              </button>
              <button
                onClick={() => handleSelectState('attempt_1', '12')}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  demoState === 'attempt_1'
                    ? 'bg-amber-400 text-black font-bold border-amber-400'
                    : 'bg-[#0F1813] text-zinc-400 border-[#1B2F21] hover:text-white'
                }`}
              >
                2. Failed Attempt 1/3
              </button>
              <button
                onClick={() => handleSelectState('lockdown_otp')}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  demoState === 'lockdown_otp'
                    ? 'bg-rose-500 text-white font-bold border-rose-500'
                    : 'bg-[#0F1813] text-zinc-400 border-[#1B2F21] hover:text-white'
                }`}
              >
                3. 3-Fail OTP Lockdown
              </button>
              <button
                onClick={() => handleSelectState('unlocked', '1337')}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  demoState === 'unlocked'
                    ? 'bg-emerald-400 text-black font-bold border-emerald-400'
                    : 'bg-[#0F1813] text-zinc-400 border-[#1B2F21] hover:text-white'
                }`}
              >
                4. Decrypted Session
              </button>
            </div>

            {/* Dynamic Interactive Card Based on State */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#060A08] border border-[#1B2F21] space-y-4">
              {demoState === 'lockdown_otp' ? (
                /* Lockdown State View */
                <div className="space-y-4 font-mono text-left animate-fadeIn">
                  <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">[BREACH_DEFENSE_ENGAGED]</span>
                      <span>3 failed attempts detected! Thread is completely locked down. Verification OTP dispatched to registered email.</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] text-zinc-400 uppercase tracking-wider block">
                      Automatic Recovery Email OTP
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 py-2 px-3 rounded-lg bg-[#0E1511] border border-rose-500/40 text-[#00FF66] text-center tracking-[0.5em] text-lg font-bold">
                        8 8 5 5 9 3
                      </div>
                      <span className="px-3 py-2 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                        VERIFIED
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-500">
                    Defense Guarantee: No one can brute-force your PIN. Even if 3 attempts are made, only the owner with email access can restore and unlock the chat.
                  </p>
                </div>
              ) : demoState === 'unlocked' ? (
                /* Unlocked State View */
                <div className="space-y-3 font-mono text-left animate-fadeIn">
                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>VAULT DECRYPTED // AUTHORIZED WORKSPACE READY</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0E1511] border border-[#1B2F21] space-y-2 text-xs">
                    <div className="flex items-center justify-between text-zinc-400 border-b border-[#1B2F21] pb-2">
                      <span className="text-[#00FF66]">Session Token:</span>
                      <span className="text-[10px] text-zinc-500 truncate max-w-[200px]">eyJhbGciOi...1h-exp</span>
                    </div>
                    <p className="text-[#F2F0EA] leading-relaxed">
                      "API Keys & Database Credentials securely decrypted into active memory view."
                    </p>
                  </div>
                </div>
              ) : (
                /* Locked State View */
                <div className="space-y-4 font-mono text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-400">PIN Authorization:</span>
                    <span className="text-xs font-bold text-amber-400">
                      {demoState === 'attempt_1' ? '2 Attempts Remaining' : '3 Attempts Remaining'}
                    </span>
                  </div>

                  {/* 4-Digit Display */}
                  <div className="flex items-center justify-center gap-3 py-2">
                    {[0, 1, 2, 3].map((idx) => {
                      const isEntered = simulatedPin.length > idx;
                      return (
                        <div
                          key={idx}
                          className={`w-12 h-14 rounded-xl border flex items-center justify-center text-xl transition-all ${
                            isEntered
                              ? 'border-[#00FF66] bg-[#00FF66]/20 text-[#00FF66] font-bold shadow-[0_0_15px_rgba(0,255,102,0.3)]'
                              : 'border-[#1B2F21] bg-[#0E1511] text-zinc-600'
                          }`}
                        >
                          {isEntered ? '●' : '○'}
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    Zero Message Leaks: The sidebar preview, search index, and message payload are 100% cloaked until the correct PIN is provided.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4 KEY DETAILED FEATURES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
        {/* Card 1 */}
        <div className="p-6 rounded-xl bg-[#090D0B] border border-[#1B2F21] hover:border-[#00FF66]/50 transition-all space-y-3 group shadow-lg">
          <div className="w-10 h-10 rounded-lg bg-[#0F1813] border border-[#1B2F21] flex items-center justify-center text-[#00FF66] group-hover:shadow-[0_0_15px_rgba(0,255,102,0.3)] transition-all">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#F2F0EA]">Zero-Knowledge Cloaking</h3>
          <p className="text-xs text-[#A7A59D] leading-relaxed">
            When locked, messages are never sent in API list payloads or stored unencrypted in state. No shoulder-surfers or screen shares can see your data.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 rounded-xl bg-[#090D0B] border border-[#1B2F21] hover:border-amber-400/50 transition-all space-y-3 group shadow-lg">
          <div className="w-10 h-10 rounded-lg bg-[#18150F] border border-amber-900/30 flex items-center justify-center text-amber-400 group-hover:shadow-[0_0_15px_rgba(251,191,36,0.3)] transition-all">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#F2F0EA]">3-Attempt Breach Defense</h3>
          <p className="text-xs text-[#A7A59D] leading-relaxed">
            Intruder resistance built-in. If an unauthorized user attempts 3 incorrect PIN guesses, the chat automatically engages cryptographic lockdown.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-6 rounded-xl bg-[#090D0B] border border-[#1B2F21] hover:border-[#00FF66]/50 transition-all space-y-3 group shadow-lg">
          <div className="w-10 h-10 rounded-lg bg-[#0F1813] border border-[#1B2F21] flex items-center justify-center text-[#00FF66] group-hover:shadow-[0_0_15px_rgba(0,255,102,0.3)] transition-all">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#F2F0EA]">Automated Email OTP</h3>
          <p className="text-xs text-[#A7A59D] leading-relaxed">
            Lockdown immediately dispatches a 6-digit OTP code to the verified user's inbox. Only the actual account owner can restore access.
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-6 rounded-xl bg-[#090D0B] border border-[#1B2F21] hover:border-cyan-400/50 transition-all space-y-3 group shadow-lg">
          <div className="w-10 h-10 rounded-lg bg-[#0F1618] border border-cyan-900/30 flex items-center justify-center text-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all">
            <Fingerprint className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#F2F0EA]">Ephemeral Session Vault</h3>
          <p className="text-xs text-[#A7A59D] leading-relaxed">
            Successful unlock issues a short-lived, signed session token that automatically expires. You can re-lock with a single click at any moment.
          </p>
        </div>
      </div>
    </section>
  );
};
