import React, { useState, useEffect, useCallback } from 'react';
import { DesktopLaptopIntro } from './DesktopLaptopIntro';
import { MobilePhoneIntro } from './MobilePhoneIntro';
import './intro.css';

/**
 * CinematicIntro Controller Component
 * 
 * Renders a full-screen, high-craft dark scene with responsive device animation:
 * - Desktop/Laptop (>= 768px): 3D hinged laptop opening sequence
 * - Mobile (< 768px): Vertical smartphone wake & typing sequence
 * 
 * Features:
 * - Session-aware playback (`sessionStorage.getItem('nexa_intro_seen')`)
 * - `prefers-reduced-motion` compliance
 * - Keyboard ('Escape') and click Skip functionality
 * - Event listener for manual intro replays (`nexa:play-intro`)
 */
export const CinematicIntro = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'screenOn' | 'typing' | 'transitioning' | 'completed'
  const [isMobile, setIsMobile] = useState(false);

  // Skip / Complete Handler
  const handleComplete = useCallback(() => {
    setStage('transitioning');
    try {
      sessionStorage.setItem('nexa_intro_seen', 'true');
    } catch (e) {
      // Ignore storage errors if disabled
    }
    setTimeout(() => {
      setStage('completed');
      setIsVisible(false);
    }, 500);
  }, []);

  // Main Timeline Initialization & Responsive Checks
  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    // Check session storage flag
    const hasSeenIntro = sessionStorage.getItem('nexa_intro_seen');
    if (hasSeenIntro) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }

    // Responsive screen width listener
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Allow replaying via custom event
    const handleReplayEvent = () => {
      setIsVisible(true);
      setStage('closed');
      runTimeline();
    };
    window.addEventListener('nexa:play-intro', handleReplayEvent);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('nexa:play-intro', handleReplayEvent);
    };
  }, []);

  // Run the multi-stage animation sequence
  const runTimeline = useCallback(() => {
    const t1 = setTimeout(() => setStage('opening'), 300);
    const t2 = setTimeout(() => setStage('screenOn'), 1000);
    const t3 = setTimeout(() => setStage('typing'), 1600);
    const t4 = setTimeout(() => setStage('transitioning'), 2800);
    const t5 = setTimeout(() => {
      setStage('completed');
      setIsVisible(false);
      try {
        sessionStorage.setItem('nexa_intro_seen', 'true');
      } catch (e) {}
    }, 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  // Trigger timeline whenever intro becomes visible
  useEffect(() => {
    if (isVisible) {
      const cleanup = runTimeline();
      return cleanup;
    }
  }, [isVisible, runTimeline]);

  // Listen for Escape key to skip intro
  useEffect(() => {
    if (!isVisible) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        handleComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, handleComplete]);

  if (!isVisible || stage === 'completed') {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] w-full h-full bg-[#0B0C0E] cinematic-radial-bg flex flex-col items-center justify-center overflow-hidden font-sans select-none transition-opacity duration-700 ${
        stage === 'transitioning' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Application Opening Animation"
      role="region"
    >
      {/* Background Subtle Grain Texture Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#17191C_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      {/* Main Responsive Device Animation Stage */}
      <div className="relative z-10 w-full flex items-center justify-center">
        {isMobile ? (
          <MobilePhoneIntro stage={stage} />
        ) : (
          <DesktopLaptopIntro stage={stage} />
        )}
      </div>

      {/* Subtle Bottom Controls (Skip Button & Status) */}
      <div className="absolute bottom-6 inset-x-0 z-20 px-8 flex items-center justify-between text-xs font-mono text-[#A6A39B]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF2F] animate-pulse" />
          <span className="tracking-wider">NEXA AI OS</span>
        </div>

        <button
          onClick={handleComplete}
          className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111315] hover:bg-[#17191C] border border-[#292B2F] text-[#F2F1ED] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C7FF2F]"
          title="Skip intro animation (Esc)"
        >
          <span>Skip</span>
          <span className="text-[10px] text-[#A6A39B] group-hover:text-[#C7FF2F] transition-colors">
            ↵
          </span>
        </button>
      </div>
    </div>
  );
};
