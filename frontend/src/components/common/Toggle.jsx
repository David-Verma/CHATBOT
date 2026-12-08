import React from 'react';
import { cn } from '../../utils/cn';

export const Toggle = ({
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  className,
}) => {
  return (
    <label className={cn('flex items-center justify-between gap-4 cursor-pointer select-none', disabled && 'opacity-50 cursor-not-allowed', className)}>
      {(label || description) && (
        <div className="space-y-0.5">
          {label && <div className="text-sm font-medium text-slate-200">{label}</div>}
          {description && <div className="text-xs text-slate-400">{description}</div>}
        </div>
      )}
      <div className="relative inline-flex items-center shrink-0">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange && onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-slate-800 border border-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-indigo-500 peer-checked:to-purple-600 peer-checked:border-indigo-400/30"></div>
      </div>
    </label>
  );
};
