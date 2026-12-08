import React from 'react';
import { cn } from '../../utils/cn';

const badgeVariants = {
  default: 'nexa-badge',
  primary: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20',
  cyan: 'nexa-badge',
  pro: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-semibold',
  success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
  danger: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20',
};

export const Badge = ({ children, variant = 'default', className, icon: Icon }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.2 rounded-full text-[10px] font-medium select-none',
        badgeVariants[variant] || badgeVariants.default,
        className
      )}
    >
      {Icon && <Icon className="w-3 h-3 shrink-0" />}
      {children}
    </span>
  );
};

