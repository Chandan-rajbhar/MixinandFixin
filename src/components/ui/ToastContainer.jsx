import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

/**
 * Toast stack rendered inside #app-shell at z-[80], position absolute.
 */
export function ToastContainer({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none absolute top-[calc(4rem+var(--safe-top))] left-3 right-3 z-[80] flex flex-col items-center gap-2"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'error'
            ? AlertCircle
            : toast.variant === 'success'
            ? CheckCircle2
            : Info;
        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto w-full max-w-sm rounded-2xl bg-hero text-heroText px-3.5 py-2.5 shadow-nav border border-white/15 flex items-center gap-2.5 text-xs font-medium"
          >
            <Icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span className="flex-1 min-w-0 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
