import React, { useEffect, useRef } from 'react';

/**
 * MatrixRain — Hacker-style animated binary rain canvas component.
 * Features:
 * - Falling binary digits ('0' and '1')
 * - Smooth fading trails
 * - Neon green palette with brighter lead glyphs
 * - Throttled frame loop (~33fps) for minimal CPU/GPU overhead
 * - DevicePixelRatio-aware crisp rendering
 * - Non-blocking pointer events (pointer-events-none)
 * - Automatic cleanup on unmount
 * - Respects prefers-reduced-motion
 */
export const MatrixRain = ({ opacity = 0.85 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Accessibility check: respect reduced motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    const fontSize = 16;
    const binaryChars = ['0', '1'];

    // Frame-rate throttle (reduced falling speed by 20% for smooth, cinematic binary rain)
    const fps = 26.4; // 33 * (1 - 0.20)
    const frameInterval = 1000 / fps;
    let lastFrameTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      columns = Math.max(1, Math.floor(width / fontSize));
      drops = [];
      for (let i = 0; i < columns; i++) {
        // Stagger drops randomly above/across screen so the rain starts naturally
        drops[i] = Math.floor(Math.random() * -50);
      }

      // Initial clear background
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // If user prefers reduced motion, render a subtle static matrix grid once
      if (prefersReducedMotion) {
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        for (let x = 0; x < columns; x++) {
          const numRows = Math.floor(height / fontSize);
          for (let y = 0; y < numRows; y++) {
            if (Math.random() > 0.88) {
              const char = binaryChars[Math.floor(Math.random() * binaryChars.length)];
              ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0, 255, 102, 0.25)' : 'rgba(0, 255, 102, 0.12)';
              ctx.fillText(char, x * fontSize, y * fontSize);
            }
          }
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const draw = (currentTime) => {
      animationFrameId = requestAnimationFrame(draw);

      const elapsed = currentTime - lastFrameTime;
      if (elapsed < frameInterval) return;
      lastFrameTime = currentTime - (elapsed % frameInterval);

      // Fading background trail effect (semi-transparent black overlay)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px "JetBrains Mono", Consolas, "Courier New", monospace`;

      for (let i = 0; i < columns; i++) {
        const char = binaryChars[Math.floor(Math.random() * binaryChars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Draw bright leading character
        ctx.fillStyle = '#E6FFFA';
        ctx.shadowColor = '#00FF66';
        ctx.shadowBlur = 8;
        ctx.fillText(char, x, y);

        // Previous character in neon green trail
        if (drops[i] > 1) {
          const trailChar = binaryChars[Math.floor(Math.random() * binaryChars.length)];
          ctx.fillStyle = '#00FF66';
          ctx.shadowColor = '#00FF66';
          ctx.shadowBlur = 4;
          ctx.fillText(trailChar, x, y - fontSize);
        }

        // Reset drop to top with randomized delay when reaching bottom
        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      ctx.shadowBlur = 0; // reset shadow
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity }}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 select-none bg-black"
    />
  );
};
