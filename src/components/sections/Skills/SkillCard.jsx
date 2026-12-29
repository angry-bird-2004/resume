import React, { useEffect, useRef, useState } from 'react';
import { getIconComponent } from '../../../utils/iconMap';

export default function SkillCard({ category }) {
  const { title, subtitle, iconName, barColor, skills = [] } = category;
  const Icon = getIconComponent(iconName);
  const gradientClass =
    barColor && barColor.includes('from-') ? barColor : 'from-violet-500 to-indigo-400';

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
    <div ref={cardRef} className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 space-y-5 h-full">
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
          style={{
            background: 'var(--bg-pill)',
            borderColor: 'var(--border-accent)',
            color: 'var(--accent-soft)',
          }}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
            {title}
          </h3>
          {subtitle && (
            <p className="text-[11px] font-mono truncate" style={{ color: 'var(--text-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3.5">
        {skills.map((skill, idx) => (
          <div key={`${skill.name}-${idx}`} className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="truncate pr-2" style={{ color: 'var(--text-secondary)' }}>
                {skill.name}
              </span>
              <span className="font-mono font-bold shrink-0" style={{ color: 'var(--accent-soft)' }}>
                {skill.level}%
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: 'var(--bg-input)' }}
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
          <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            No skills added yet.
          </p>
        )}
      </div>
    </div>
  );
}
