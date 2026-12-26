import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  const isError = toast.variant === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`no-print fixed top-16 left-3 right-3 sm:left-auto sm:top-auto sm:bottom-6 sm:right-6 z-50 transform transition-all duration-300 ${
        toast.show
          ? 'translate-y-0 opacity-100 scale-100'
          : '-translate-y-4 sm:translate-y-8 opacity-0 scale-95 pointer-events-none'
      } glass-card flex items-center gap-3 px-4 py-3 rounded-2xl sm:max-w-sm`}
      style={{
        borderColor: isError ? 'rgba(244, 63, 94, 0.45)' : 'var(--border-accent)',
      }}
    >
      <div
        className={`p-1.5 rounded-xl shrink-0 ${
          isError
            ? 'bg-rose-500/15 text-rose-400'
            : 'bg-violet-500/15 text-violet-400'
        }`}
      >
        {isError ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
      </div>
      <div className="overflow-hidden flex-1">
        <p
          className={`text-xs font-bold font-mono truncate ${
            isError ? 'text-rose-400' : ''
          }`}
          style={!isError ? { color: 'var(--accent-soft)' } : undefined}
        >
          {toast.title}
        </p>
        {toast.msg && (
          <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
            {toast.msg}
          </p>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 rounded-lg opacity-60 hover:opacity-100 shrink-0 cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
