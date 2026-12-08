import React, { useEffect, useState } from 'react';

/**
 * MobilePhoneIntro - Precision Handcrafted Vertical Smartphone Opening Sequence
 * 
 * Features physical hardware details:
 * - Metallic space-gray chassis with antenna break lines
 * - Physical side hardware buttons (Power, Volume up/down)
 * - Dynamic Island with front camera lens and IR sensor
 * - Specular glass reflection & OLED true-black screen surface
 * - Bottom speaker grille micro-dots & USB-C port outline
 * - Authentic mobile AI workspace UI preview
 */
export const MobilePhoneIntro = ({ stage }) => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Ask anything...';

  // Typewriter effect for mobile input preview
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
      }, 55);
      return () => clearInterval(interval);
    } else {
      setTypedText('');
    }
  }, [stage]);

  // Overall phone container transform
  const getPhoneTransform = () => {
    if (stage === 'transitioning' || stage === 'completed') {
      return 'scale(2.3) translateY(24px)';
    }
    if (stage === 'closed') {
      return 'scale(0.92) translateY(20px)';
    }
    return 'scale(1) translateY(0px)';
  };

  return (
    <div className="relative w-full max-w-sm h-[610px] flex items-center justify-center select-none">
      {/* Ambient Ground Shadow beneath vertical smartphone */}
      <div
        className="absolute bottom-4 w-52 h-10 rounded-[100%] bg-black/95 blur-xl transition-all duration-1000 ease-out"
        style={{
          opacity: stage === 'closed' ? 0.3 : 0.9,
          transform: stage === 'transitioning' ? 'scale(2.2) opacity(0)' : 'scale(1)',
        }}
      />

      {/* Main Smartphone Physical Body */}
      <div
        className="relative w-[284px] h-[570px] rounded-[40px] p-[10px] bg-[#16181C] border border-[#2B2E34] phone-ground-shadow transition-all duration-1000 ease-out flex flex-col justify-between overflow-hidden"
        style={{
          transform: getPhoneTransform(),
          opacity: stage === 'transitioning' ? 0 : 1,
          boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.95), inset 0 1px 1px rgba(255, 255, 255, 0.12)',
        }}
      >
        {/* Antenna Line Breaks on Metallic Frame */}
        <div className="absolute left-0 top-16 w-full h-[1px] bg-[#2B2E34]/40" />
        <div className="absolute left-0 bottom-16 w-full h-[1px] bg-[#2B2E34]/40" />

        {/* Physical Side Buttons */}
        <div className="absolute left-[-3px] top-24 w-[3px] h-9 bg-[#2B2E34] rounded-l-sm border-l border-white/10" />
        <div className="absolute left-[-3px] top-36 w-[3px] h-9 bg-[#2B2E34] rounded-l-sm border-l border-white/10" />
        <div className="absolute right-[-3px] top-28 w-[3px] h-14 bg-[#2B2E34] rounded-r-sm border-r border-white/10" />

        {/* OLED Display Container */}
        <div className="relative w-full h-full rounded-[32px] bg-[#060708] overflow-hidden border border-[#23262B] flex flex-col">
          {/* Glass Specular Reflection Overlay */}
          <div className="absolute inset-0 glass-reflection pointer-events-none z-30 opacity-35" />

          {/* Dynamic Island / Front Camera Sensor Notch */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-22 h-4 bg-[#090A0C] rounded-full border border-[#23262B] z-40 flex items-center justify-between px-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#040506] border border-[#2B2E34] flex items-center justify-center">
              <div className="w-0.5 h-0.5 rounded-full bg-blue-400/40" />
            </div>
            {stage !== 'closed' && (
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
            )}
          </div>

          {/* Screen Content */}
          <div
            className={`w-full h-full flex flex-col bg-[#0B0C0E] text-[#F2F1ED] font-sans transition-all duration-700 ${
              stage === 'closed'
                ? 'opacity-0 scale-95'
                : stage === 'opening'
                ? 'opacity-15 blur-xs'
                : 'animate-screen-wake opacity-100'
            }`}
          >
            {/* Mobile Status Bar */}
            <div className="pt-2 px-5 h-9 flex items-center justify-between text-[10px] font-mono text-[#A6A39B] shrink-0 z-20">
              <span className="font-semibold">09:41</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF2F]" />
                <span className="text-[9px]">5G</span>
              </div>
            </div>

            {/* Mobile Header */}
            <div className="px-4 py-2 border-b border-[#23262B] bg-[#111316] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md bg-[#16181D] border border-[#272A30] flex items-center justify-center text-[10px] text-[#C7FF2F] font-bold">
                  ✦
                </div>
                <span className="text-xs font-bold tracking-tight text-[#F2F1ED]">NEXA AI</span>
              </div>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#16181D] text-[#C7FF2F] border border-[#272A30]">
                Gemini Active
              </span>
            </div>

            {/* Mobile Chat Workspace Body */}
            <div className="flex-1 p-3.5 flex flex-col justify-between overflow-hidden bg-[#0B0C0E]">
              {/* Message Stream */}
              <div className="space-y-3 pt-1">
                <div className="flex justify-end">
                  <div className="p-2.5 rounded-xl rounded-tr-xs bg-[#16181D] border border-[#272A30] text-[11px] text-[#F2F1ED] font-medium">
                    Initialize mobile workspace
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-md bg-[#16181D] border border-[#272A30] flex items-center justify-center text-[10px] text-[#C7FF2F] font-bold shrink-0">
                    ✦
                  </div>
                  <div className="p-2.5 rounded-xl rounded-tl-xs bg-[#111316] border border-[#23262B] text-[11px] text-[#F2F1ED] leading-relaxed">
                    NEXA AI online. Persistent memory & documents connected.
                  </div>
                </div>
              </div>

              {/* Mobile Terminal / Input Preview */}
              <div className="p-2 rounded-xl bg-[#111316] border border-[#23262B] flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#F2F1ED] overflow-hidden">
                  <span className="text-[#C7FF2F] font-bold">&gt;</span>
                  <span className="truncate">{typedText}</span>
                  <span className="w-1 h-3 bg-[#C7FF2F] animate-lime-cursor shrink-0" />
                </div>
                <div className="w-5 h-5 rounded-md bg-[#16181D] border border-[#272A30] flex items-center justify-center text-[#C7FF2F] text-[10px] font-bold">
                  ➤
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Speaker Grille & Charging Port Details */}
        <div className="h-3 flex items-center justify-between px-6 pt-1">
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-[#2B2E34]" />
            <div className="w-1 h-1 rounded-full bg-[#2B2E34]" />
          </div>
          <div className="w-6 h-1 rounded-full bg-[#2B2E34]" />
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-[#2B2E34]" />
            <div className="w-1 h-1 rounded-full bg-[#2B2E34]" />
          </div>
        </div>
      </div>
    </div>
  );
};
