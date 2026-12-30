import React, { useEffect, useRef, useState } from 'react';
import { getIconComponent } from '../../../utils/iconMap';

export default function SkillCard({ category }) {
  const { title, subtitle, iconName, barColor, skills = [] } = category;
  const Icon = getIconComponent(iconName);
  const gradientClass =
    barColor && barColor.includes('from-') ? barColor : 'from-rose-700 to-rose-400';

  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="glass-card glass-card-hover relative overflow-hidden rounded-xl sm:rounded-2xl p-3.5 min-[380px]:p-4 sm:p-6 space-y-3.5 sm:space-y-5 h-full min-w-0"
    >
      {/* Subtle top crimson accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-75"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--accent-soft), transparent)',
        }}
      />

      {/* Card Header */}
      <div className="flex items-center justify-between gap-2.5 min-w-0">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border shrink-0 shadow-sm"
            style={{
              background: 'var(--bg-pill)',
              borderColor: 'var(--border-accent)',
              color: 'var(--accent-soft)',
            }}
          >
            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <h3
              className="text-[13px] min-[380px]:text-sm font-bold truncate leading-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </h3>
            {subtitle && (
              <p
                className="text-[10px] sm:text-[11px] font-mono truncate mt-0.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {skills.length > 0 && (
          <span
            className="shrink-0 px-2 py-0.5 rounded-full text-[9.5px] sm:text-[10px] font-mono font-semibold border tabular-nums"
            style={{
              background: 'var(--bg-input)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            {skills.length}
          </span>
        )}
      </div>

      {/* Skill Proficiency Bars */}
      <div className="space-y-3 sm:space-y-3.5">
        {skills.map((skill, idx) => (
          <div key={`${skill.name}-${idx}`} className="space-y-1.5 min-w-0">
            <div className="flex items-baseline justify-between gap-2 text-[11px] sm:text-xs font-medium">
              <span className="truncate" style={{ color: 'var(--text-secondary)' }}>
                {skill.name}
              </span>
              <span
                className="font-mono font-bold shrink-0 tabular-nums"
                style={{ color: 'var(--accent-soft)' }}
              >
                {skill.level}%
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden border"
              style={{
                background: 'var(--bg-input)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div
                className={`h-full relative overflow-hidden rounded-full bg-gradient-to-r ${gradientClass} bar-shimmer`}
                style={{
                  width: inView ? `${skill.level}%` : '0%',
                  transition: `width 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 100}ms`,
                }}
              />
            </div>
          </div>
        ))}

        {skills.length === 0 && (
          <p className="text-[11px] sm:text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            No skills added yet.
          </p>
        )}
      </div>
    </div>
  );
}