import React from 'react';

/**
 * SphereDotsLoader
 * 5-Dot 3D / 4D Rotating Spherical Animation
 * 
 * Features:
 * - 5 glowing spherical dots orbiting along a 3D tilted plane (72° equidistant)
 * - 4D hyperdimensional harmonic pulsing (staggered depth & scale waves)
 * - Specular 3D highlights and dynamic luminescent glow
 * - Central radiant micro-core node
 * - Smooth CSS 3D hardware-accelerated transforms
 * 
 * Sizes:
 * - 'xs': 18px (compact for inline buttons & input indicators)
 * - 'sm': 28px
 * - 'md': 48px (cards, dropdowns, streaming state)
 * - 'lg': 76px (page sections)
 * - 'xl': 108px (full-screen session verification & splash)
 */

export const SphereDotsLoader = ({
  size = 'md',
  color = null, // uses accent if null
  text = null,
  fullScreen = false,
  className = '',
}) => {
  const sizeConfig = {
    xs: { container: 18, radius: 8, dotSize: 3.5, coreSize: 3, textClass: 'text-[10px]' },
    sm: { container: 28, radius: 12, dotSize: 5, coreSize: 4, textClass: 'text-xs' },
    md: { container: 48, radius: 20, dotSize: 7.5, coreSize: 6, textClass: 'text-xs' },
    lg: { container: 76, radius: 32, dotSize: 11, coreSize: 9, textClass: 'text-sm' },
    xl: { container: 108, radius: 46, dotSize: 15, coreSize: 13, textClass: 'text-base font-medium' },
  };

  const cfg = sizeConfig[size] || sizeConfig.md;
  const dots = [0, 1, 2, 3, 4]; // 5 dots at 72° steps

  const loaderElement = (
    <div
      className={`inline-flex flex-col items-center justify-center select-none ${className}`}
      role="status"
      aria-label={text || 'Loading'}
    >
      {/* 3D Perspective Viewport */}
      <div
        className="relative flex items-center justify-center"
        style={{
          width: `${cfg.container}px`,
          height: `${cfg.container}px`,
          perspective: `${cfg.container * 4}px`,
        }}
      >
        {/* Subtle Ambient Glowing Aura */}
        <div
          className="absolute rounded-full pointer-events-none transition-all duration-300"
          style={{
            width: `${cfg.radius * 2.4}px`,
            height: `${cfg.radius * 2.4}px`,
            background: color
              ? `radial-gradient(circle, ${color}25 0%, transparent 70%)`
              : 'radial-gradient(circle, var(--accent-subtle) 0%, transparent 70%)',
            filter: 'blur(4px)',
          }}
        />

        {/* Central Luminous Core / Singularity */}
        <div
          className="absolute rounded-full z-10"
          style={{
            width: `${cfg.coreSize}px`,
            height: `${cfg.coreSize}px`,
            background: color || 'var(--accent)',
            boxShadow: color
              ? `0 0 10px ${color}`
              : '0 0 10px var(--accent-glow)',
            animation: 'corePulseGlow 2s ease-in-out infinite',
          }}
        />

        {/* 3D Rotating Sphere Orbit Gimbal */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transformStyle: 'preserve-3d',
            animation: 'sphereTumble4D 2.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite',
          }}
        >
          {dots.map((index) => {
            const angleDeg = index * 72;
            const angleRad = (angleDeg * Math.PI) / 180;
            const x = Math.cos(angleRad) * cfg.radius;
            const y = Math.sin(angleRad) * cfg.radius;

            return (
              <div
                key={index}
                className="absolute flex items-center justify-center"
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* 4D Pulsing / Rotating Individual Dot */}
                <div
                  className="rounded-full shadow-lg"
                  style={{
                    width: `${cfg.dotSize}px`,
                    height: `${cfg.dotSize}px`,
                    background: color
                      ? `radial-gradient(circle at 30% 30%, #FFFFFF 0%, ${color} 45%, ${color} 100%)`
                      : 'radial-gradient(circle at 30% 30%, #FFFFFF 0%, var(--accent) 45%, var(--accent-dark) 100%)',
                    boxShadow: color
                      ? `0 0 8px ${color}, 0 2px 4px rgba(0,0,0,0.3)`
                      : '0 0 8px var(--accent-glow), 0 2px 4px rgba(0,0,0,0.35)',
                    animation: `hyperPulseDot 1.4s ease-in-out infinite`,
                    animationDelay: `${index * 0.18}s`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Optional Status Text */}
      {text && (
        <span
          className={`mt-3 font-mono tracking-wide nexa-text-secondary animate-pulse text-center ${cfg.textClass}`}
        >
          {text}
        </span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md transition-all duration-300">
        <div className="p-8 rounded-2xl nexa-surface border nexa-border nexa-modal-shadow flex flex-col items-center justify-center max-w-sm w-full animate-fadeIn">
          {loaderElement}
        </div>
      </div>
    );
  }

  return loaderElement;
};

// Aliases for intuitive imports
export const ThreeDLoader = SphereDotsLoader;
export default SphereDotsLoader;
