import React from 'react';

export default function SectionHeader({ tag, title, subtitle, compact = false, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`space-y-2 ${compact ? 'mb-5 sm:mb-6' : 'mb-6 sm:mb-8'} ${alignClass}`}>
      {tag && (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-white border-[1.5px] border-[#14171F] text-[11px] font-mono font-bold text-[#2563EB] uppercase tracking-wider shadow-[2px_2px_0px_#14171F]">
          // {tag}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-black text-[#14171F] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-[#14171F]/70 text-xs sm:text-sm max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
