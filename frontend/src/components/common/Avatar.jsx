import React from 'react';
import { cn } from '../../utils/cn';
import { User, Sparkles } from 'lucide-react';

export const Avatar = ({
  src,
  name = 'User',
  size = 'md',
  isAi = false,
  status,
  className,
}) => {
  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base font-semibold',
    xl: 'w-20 h-20 text-xl font-bold',
  };

  const getInitials = (str) => {
    return str
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className={cn('relative inline-flex shrink-0 items-center justify-center rounded-full', sizeClasses[size], className)}>
      {isAi ? (
        <div className="w-full h-full rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-2xs">
          <Sparkles className="w-1/2 h-1/2" />
        </div>
      ) : src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full rounded-full object-cover border nexa-border"
        />
      ) : (
        <div className="w-full h-full rounded-full bg-neutral-200 dark:bg-neutral-800 border nexa-border flex items-center justify-center text-neutral-800 dark:text-neutral-200 font-medium select-none">
          {name ? getInitials(name) : <User className="w-1/2 h-1/2 nexa-text-muted" />}
        </div>
      )}

      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full ring-2 ring-[var(--bg-base)]',
            size === 'xs' || size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5',
            status === 'online' ? 'bg-emerald-500' : 'bg-neutral-400'
          )}
        />
      )}
    </div>
  );

};
