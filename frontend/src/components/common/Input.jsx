import React from 'react';
import { cn } from '../../utils/cn';

export const Input = React.forwardRef(({
  label,
  error,
  helperText,
  icon: Icon,
  endIcon: EndIcon,
  onEndIconClick,
  className,
  wrapperClassName,
  type = 'text',
  ...props
}, ref) => {
  return (
    <div className={cn('w-full space-y-1.5', wrapperClassName)}>
      {label && (
        <label className="block text-xs font-medium text-slate-400">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 pointer-events-none text-slate-400">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          className={cn(
            'w-full nexa-input text-sm rounded-lg border nexa-border px-3 py-2 transition-all duration-150 outline-none',
            'focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/20',
            'disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-slate-500',
            Icon && 'pl-9',
            EndIcon && 'pr-9',
            error && 'border-rose-500 focus:border-rose-500',
            className
          )}
          {...props}
        />

        {EndIcon && (
          <button
            type="button"
            onClick={onEndIconClick}
            className="absolute right-3.5 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <EndIcon className="w-4 h-4" />
          </button>
        )}
      </div>
      {error ? (
        <p className="text-xs text-rose-400 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';
