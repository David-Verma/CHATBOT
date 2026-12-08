import React, { useEffect, useState } from 'react';

/**
 * DesktopLaptopIntro - Precision Handcrafted Hardware & Software Opening Sequence
 * 
 * Features physical hardware details:
 * - Anodized space-gray aluminum chassis with chamfered edge highlights
 * - Web camera glass lens + IR camera + tiny green LED tally light
 * - Rubber screen cushioning pads on top bezel corners
 * - Micro-etched 'NEXA WORKSTATION' chin branding
 * - Recessed chiclet keyboard deck with spacebar, trackpad, and soft key backlighting
 * - Specular glass screen anti-reflective coating
 * - Realistic developer workspace UI preview (URL bar, latency tag, context engine output)
 */
export const DesktopLaptopIntro = ({ stage }) => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Ask NEXA AI anything...';

  // Typewriter effect for the preview input inside the laptop display
  useEffect(() => {
    if (stage === 'typing' || stage === 'transitioning' || stage === 'completed') {
      let currentLength = 0;
      const interval = setInterval(() => {
        if (currentLength <= fullText.length) {
          setTypedText(fullText.slice(0, currentLength));
          currentLength++;
        } else {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    } else {
      setTypedText('');
    }
  }, [stage]);

  // Hinge Lid rotation angle based on animation stage
  const getLidTransform = () => {
    switch (stage) {
      case 'closed':
        return 'rotateX(-88deg)';
      case 'opening':
        return 'rotateX(-18deg)';
      case 'screenOn':
      case 'typing':
      case 'transitioning':
      case 'completed':
        return 'rotateX(0deg)';
      default:
        return 'rotateX(-88deg)';
    }
  };

  // Overall viewport scaling & transition
  const getContainerTransform = () => {
    if (stage === 'transitioning' || stage === 'completed') {
      return 'scale(2.5) translateY(24px)';
    }
    if (stage === 'closed') {
      return 'scale(0.94) translateY(28px)';
    }
    return 'scale(1) translateY(0px)';
  };

  return (
    <div className="relative w-full max-w-4xl h-[570px] flex items-center justify-center perspective-1200 select-none">
      {/* Soft Physical Ambient Occlusion Ground Shadow */}
      <div
        className="absolute bottom-8 w-[660px] h-12 rounded-[100%] bg-black/90 blur-xl transition-all duration-1000 ease-out"
        style={{
          opacity: stage === 'closed' ? 0.35 : 0.85,
          transform: stage === 'transitioning' ? 'scale(2) opacity(0)' : 'scale(1)',
        }}
      />

      {/* Main Laptop Physical Assembly */}
      <div
        className="relative flex flex-col items-center transition-all duration-1000 ease-out preserve-3d"
        style={{
          transform: getContainerTransform(),
          opacity: stage === 'transitioning' ? 0 : 1,
        }}
      >
        {/* ================= 3D HINGED DISPLAY LID ================= */}
        <div
          className="relative w-[700px] h-[440px] rounded-t-2xl p-[11px] bg-[#16181C] border border-[#2B2E34] border-b-0 shadow-2xl preserve-3d hinge-bottom transition-transform duration-1000 cubic-bezier(0.16, 1, 0.3, 1) chamfer-edge-top"
          style={{
            transform: getLidTransform(),
            boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.95), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Rubber Lid Cushion Bumper Pads (Top Corners) */}
          <div className="absolute top-2 left-3 w-2 h-0.5 rounded-full bg-[#0B0C0E]" />
          <div className="absolute top-2 right-3 w-2 h-0.5 rounded-full bg-[#0B0C0E]" />

          {/* Precision Top Webcam Assembly */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            <div className="w-1.5 h-1.5 rounded-full bg-[#08090A] border border-[#2B2E34] flex items-center justify-center">
              <div className="w-0.5 h-0.5 rounded-full bg-blue-400/40" />
            </div>
            {stage !== 'closed' && (
              <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </div>

          {/* Screen Glass Display Frame */}
          <div className="relative w-full h-full rounded-xl bg-[#060708] overflow-hidden border border-[#25282E] flex flex-col">
            {/* Anti-reflective Glass Specular Overlay */}
            <div className="absolute inset-0 glass-reflection pointer-events-none z-30 opacity-40" />

            {/* Display Screen Content */}
            <div
              className={`w-full h-full flex flex-col bg-[#0B0C0E] text-[#F2F1ED] font-sans transition-all duration-700 ${
                stage === 'closed'
                  ? 'opacity-0 scale-95'
                  : stage === 'opening'
                  ? 'opacity-15 blur-xs'
                  : 'animate-screen-wake opacity-100'
              }`}
            >
              {/* Authentic Browser / App Window Chrome */}
              <div className="h-9 px-4 bg-[#111316] border-b border-[#23262B] flex items-center justify-between shrink-0">
                {/* Window Controls & URL Bar */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80" />
                  </div>
                  <div className="px-3 py-1 rounded-md bg-[#16181D] border border-[#23262B] flex items-center gap-2 text-[10px] font-mono text-[#A6A39B]">
                    <span className="text-[#C7FF2F]">🔒</span>
                    <span>nexa.ai/workspace</span>
                  </div>
                </div>

                {/* System Status Indicators */}
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#16181D] border border-[#23262B] text-[10px] font-mono text-[#A6A39B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF2F]" />
                    <span>Gemini 3.6 // 14ms</span>
                  </div>
                </div>
              </div>

              {/* Developer Workspace Chatbot UI Body */}
              <div className="flex-1 p-5 flex flex-col justify-between overflow-hidden bg-[#0B0C0E]">
                {/* Conversation Feed */}
                <div className="space-y-3.5 font-sans">
                  {/* User Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[70%] px-3.5 py-2 rounded-xl rounded-tr-xs bg-[#16181D] border border-[#272A30] text-xs text-[#F2F1ED] font-medium">
                      Initialize system prompt for memory context persistence
                    </div>
                  </div>

                  {/* AI Response Block */}
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-[#16181D] border border-[#272A30] flex items-center justify-center text-[11px] text-[#C7FF2F] font-bold shrink-0 shadow-2xs">
                      ✦
                    </div>
                    <div className="max-w-[82%] p-3.5 rounded-xl rounded-tl-xs bg-[#111316] border border-[#23262B] text-xs text-[#F2F1ED] space-y-2">
                      <p className="leading-relaxed font-normal">
                        NEXA AI context engine loaded. 12 long-term memory vectors active.
                      </p>
                      <div className="p-2 rounded-md bg-[#07080A] border border-[#23262B] font-mono text-[10px] text-[#C7FF2F] flex items-center justify-between">
                        <span>SYSTEM_READY :: MULTI_MODEL_ONLINE</span>
                        <span className="text-[#A6A39B]">100% GROQ/GEMINI</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Terminal / Input Bar */}
                <div className="mt-3 p-2.5 rounded-xl bg-[#111316] border border-[#23262B] flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#F2F1ED] overflow-hidden">
                    <span className="text-[#C7FF2F] font-bold">&gt;</span>
                    <span className="truncate">{typedText}</span>
                    <span className="w-1.5 h-3.5 bg-[#C7FF2F] animate-lime-cursor shrink-0" />
                  </div>
                  <div className="px-2 py-1 rounded bg-[#16181D] border border-[#272A30] text-[10px] font-mono text-[#C7FF2F]">
                    ⏎ Send
                  </div>
                </div>
              </div>

              {/* Micro-etched Chin Branding at Bottom of Display */}
              <div className="h-4 bg-[#090A0C] border-t border-[#1C1E23] flex items-center justify-center shrink-0">
                <span className="text-[9px] font-mono tracking-widest text-[#424650] uppercase">
                  NEXA WORKSTATION PRO
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= LAPTOP BASE / KEYBOARD DECK ================= */}
        <div
          className="relative w-[740px] h-[34px] keyboard-deck-bg rounded-b-2xl border border-[#2B2E34] border-t-0 shadow-2xl flex flex-col items-center justify-between p-1.5 chamfer-edge-bottom"
          style={{
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Display Center Hinge Barrel */}
          <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-36 h-[7px] bg-[#0A0B0D] rounded-b-md border border-[#2B2E34] border-t-0" />

          {/* Recessed Chiclet Keyboard Layout (Visible subtle key caps) */}
          <div className="w-[660px] h-[16px] rounded bg-[#0A0B0D] border border-[#1E2026] p-0.5 flex flex-col justify-between overflow-hidden">
            {/* Function & QWERTY Key Rows Suggestion */}
            <div className="flex items-center justify-between gap-0.5 h-full">
              {Array.from({ length: 15 }).map((_, i) => (
                <div key={i} className="flex-1 h-full key-cap rounded-[2px]" />
              ))}
              <div className="w-8 h-full key-cap rounded-[2px] bg-[#C7FF2F]/20 border border-[#C7FF2F]/30" />
            </div>
          </div>

          {/* Trackpad & Front Lip Thumb Groove */}
          <div className="flex items-center justify-between w-full px-8">
            <div className="w-12 h-1 rounded-full bg-[#1C1E23]" />
            <div className="w-24 h-2.5 rounded-sm bg-[#121316] border border-[#25282E] shadow-inner" />
            <div className="w-12 h-1 rounded-full bg-[#1C1E23]" />
          </div>

          {/* Power/Status LED on Side Deck */}
          <div className="absolute right-5 top-2 flex items-center gap-1">
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                stage === 'closed' ? 'bg-[#2B2E34]' : 'bg-[#C7FF2F] shadow-[0_0_6px_#C7FF2F]'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
