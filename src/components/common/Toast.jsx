import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  const isError = toast.variant === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`no-print fixed top-4 right-4 sm:top-auto sm:bottom-6 sm:right-6 z-50 transform transition-all duration-300 ${
        toast.show
          ? 'translate-y-0 opacity-100'
          : '-translate-y-8 sm:translate-y-12 opacity-0 pointer-events-none'
      } flex items-center gap-3 px-4 py-3 rounded-xl bg-[#14171F] text-white border-2 border-[#14171F] ${
        isError ? 'shadow-[4px_4px_0px_#E85D3F]' : 'shadow-[4px_4px_0px_#2563EB]'
      } max-w-xs sm:max-w-md`}
    >
      <div
        className={`p-1.5 rounded-lg shrink-0 ${
          isError ? 'bg-[#E85D3F]/20 text-[#E85D3F]' : 'bg-[#2563EB]/25 text-[#38BDF8]'
        }`}
      >
        {isError ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
      </div>
      <div className="overflow-hidden flex-1">
        <p
          className={`text-xs font-bold font-mono truncate ${
            isError ? 'text-[#FDA4AF]' : 'text-[#38BDF8]'
          }`}
        >
          {toast.title}
        </p>
        {toast.msg && <p className="text-xs text-slate-200 truncate">{toast.msg}</p>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 rounded-md text-slate-400 hover:text-white shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
