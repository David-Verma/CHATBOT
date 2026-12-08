import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer = ({ toasts = [], onRemove }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl nexa-surface border nexa-border shadow-xl text-xs font-medium animate-slideUp transition-all select-none backdrop-blur-md"
          >
            <div className="flex items-center gap-2.5 truncate">
              {isSuccess && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
              {isError && <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />}
              {!isSuccess && !isError && <Info className="w-4 h-4 text-indigo-500 shrink-0" />}
              <span className="nexa-text-primary truncate">{toast.message}</span>
            </div>

            <button
              onClick={() => onRemove(toast.id)}
              className="p-1 rounded-md text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
