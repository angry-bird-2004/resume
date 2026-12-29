import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function ModalWrapper({
  onClose,
  maxWidth = 'max-w-lg',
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
      className={`print-only-modal fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 ${className}`}
    >
      <div
        className={`${maxWidth} w-full max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl p-4 sm:p-7 border space-y-4 sm:space-y-5 relative animate-fadeIn`}
        style={{
          background: 'var(--bg-card-solid)',
          borderColor: 'var(--border-accent)',
          color: 'var(--text-primary)',
          boxShadow: '0 25px 70px -15px rgba(0, 0, 0, 0.7), 0 0 40px -20px rgba(124, 58, 237, 0.6)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="no-print btn-secondary absolute top-4 right-4 w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}
