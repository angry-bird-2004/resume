import React from 'react';
import ScrollReveal from './ScrollReveal';

export default function SectionHeader({ tag, title, subtitle, align = 'center', compact = false }) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <ScrollReveal
      variant="fade-up"
      duration={580}
      className={`flex flex-col ${alignClass} ${compact ? 'mb-8 sm:mb-10' : 'mb-10 sm:mb-12'} space-y-3`}
    >
      {tag && (
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-widest border"
          style={{
            background: 'var(--bg-pill)',
            borderColor: 'var(--border-accent)',
            color: 'var(--accent-soft)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          {tag}
        </span>
      )}
      <h2
        className="text-2xl sm:text-4xl font-extrabold tracking-tight"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-sm sm:text-base max-w-2xl leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
