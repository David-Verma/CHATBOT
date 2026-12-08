import React from 'react';
import { cn } from '../../utils/cn';
import { SphereDotsLoader } from './SphereDotsLoader';

const variants = {
  primary: 'bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-2xs active:scale-[0.98]',
  glow: 'bg-indigo-600 hover:bg-indigo-500 text-white font-medium active:scale-[0.98]',
  secondary: 'nexa-surface border nexa-border nexa-text-primary hover:bg-neutral-500/5 active:scale-[0.98]',
  ghost: 'nexa-text-muted hover:nexa-text-primary hover:bg-neutral-500/10 active:scale-[0.98]',
  danger: 'bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500/15 active:scale-[0.98]',
  accent: 'bg-indigo-600 hover:bg-indigo-500 text-white font-medium active:scale-[0.98]',
};

const sizes = {
  sm: 'px-2.5 py-1 text-xs rounded-md gap-1.5',
  md: 'px-3.5 py-2 text-xs sm:text-sm rounded-lg gap-2',
  lg: 'px-4 py-2.5 text-sm sm:text-base rounded-xl gap-2 font-medium',
  icon: 'p-2 rounded-lg',
};

export const Button = React.forwardRef(({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  ...props
}, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <SphereDotsLoader size="xs" className="shrink-0" />
      ) : (
        Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />
      )}
      {children}
      {!isLoading && Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 shrink-0" />
      )}
    </button>
  );
});

Button.displayName = 'Button';
