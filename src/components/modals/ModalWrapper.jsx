import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function ModalWrapper({
  onClose,
  maxWidth = 'max-w-lg',
  accentShadow = 'shadow-[6px_6px_0px_#14171F]',
  children,
  className = '',
}) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      className={`print-only-modal fixed inset-0 z-50 bg-[#14171F]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 ${className}`}
    >
      <div
        className={`bg-white ${maxWidth} w-full max-h-[90vh] overflow-y-auto rounded-2xl p-5 sm:p-6 border-2 border-[#14171F] ${accentShadow} space-y-4 text-[#14171F] relative animate-fadeIn`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="no-print absolute top-4 right-4 p-2 rounded-lg bg-[#F6F5F0] border-[1.5px] border-[#14171F] text-[#14171F] hover:bg-[#FDECE8] hover:text-[#E85D3F] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}
