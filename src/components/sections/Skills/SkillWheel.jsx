import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

const ICON_SLUGS = {
  python: 'python',
  javascript: 'javascript',
  js: 'javascript',
  html: 'html5',
  html5: 'html5',
  css: 'css',
  css3: 'css',
  react: 'react',
  'react.js': 'react',
  tailwind: 'tailwindcss',
  'tailwind css': 'tailwindcss',
  bootstrap: 'bootstrap',
  django: 'django',
  jwt: 'jsonwebtokens',
  postgresql: 'postgresql',
  postgres: 'postgresql',
  sqlite: 'sqlite',
  mysql: 'mysql',
  mongodb: 'mongodb',
  node: 'nodedotjs',
  'node.js': 'nodedotjs',
  express: 'express',
  docker: 'docker',
  'github actions': 'githubactions',
  render: 'render',
  railway: 'railway',
  git: 'git',
  github: 'github',
  postman: 'postman',
  vercel: 'vercel',
};

const makeShort = (name = '') => {
  const clean = name.replace(/\(.*?\)/g, '').trim();
  if (/react/i.test(clean)) return 'RE';
  if (/javascript/i.test(clean)) return 'JS';
  if (/html/i.test(clean)) return 'HTML';
  if (/css/i.test(clean)) return 'CSS';
  if (/tailwind/i.test(clean)) return 'TW';
  if (/bootstrap/i.test(clean)) return 'BS';
  if (/responsive/i.test(clean)) return 'UI';
  if (/django rest/i.test(clean)) return 'DRF';
  if (/django/i.test(clean)) return 'DJ';
  if (/rest/i.test(clean)) return 'API';
  if (/node/i.test(clean)) return 'ND';
  if (/postgres/i.test(clean)) return 'PG';
  if (/mongo/i.test(clean)) return 'MG';
  if (/git/i.test(clean)) return 'GIT';
  if (/vs code/i.test(clean)) return 'VS';
  if (/vercel/i.test(clean)) return 'VC';
  if (/python/i.test(clean)) return 'PY';
  const words = clean.split(/\s+/);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return clean.slice(0, 3).toUpperCase() || 'SK';
};

function OrbIcon({ name, short }) {
  const [failed, setFailed] = useState(false);
  const key = name.replace(/\(.*?\)/g, '').trim().toLowerCase();
  const slug = ICON_SLUGS[key];

  if (!slug || failed) return <span>{short}</span>;

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/f5f2ed`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function SkillWheel() {
  const { data } = usePortfolio();

  const items = useMemo(() => {
    const flat = (data?.skills || []).flatMap((cat) =>
      (cat.skills || []).map((s) => ({
        name: s.name,
        short: makeShort(s.name),
        level: s.level,
        category: cat.title,
        subtitle: cat.subtitle,
      }))
    );
    return flat.length > 0
      ? flat
      : [{ name: 'React.js', short: 'RE', level: 90, category: 'Frontend', subtitle: 'UI Library' }];
  }, [data?.skills]);

  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category))),
    [items]
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const count = items.length;
  const safeIdx = ((activeIdx % count) + count) % count;
  const active = items[safeIdx];

  useEffect(() => {
    if (paused || count <= 1) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 2800);
    return () => clearInterval(timer);
  }, [paused, count]);

  const pick = (idx) => {
    setPaused(true);
    setActiveIdx(((idx % count) + count) % count);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 36) {
      pick(safeIdx + (delta < 0 ? 1 : -1));
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="mb-8 sm:mb-12 min-w-0"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      {/* Orbital Semi-Circle */}
      <div
        role="group"
        aria-label="Interactive skill wheel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative mx-auto overflow-hidden select-none [--wheel-r:min(36vw,10.5rem)] sm:[--wheel-r:min(34vw,19rem)] lg:[--wheel-r:22rem] h-[calc(var(--wheel-r)+13.5rem)] sm:h-[calc(var(--wheel-r)+6rem)]"
      >
        {/* Outer dashed arc */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 rounded-full border border-dashed pointer-events-none bottom-[calc(-1*var(--wheel-r)+11.5rem)] sm:bottom-[calc(-1*var(--wheel-r)+1rem)]"
          style={{
            width: 'calc(2 * var(--wheel-r))',
            aspectRatio: '1',
            borderColor: 'var(--border-accent)',
            clipPath: 'inset(-2px -2px 50% -2px)',
          }}
        />
        {/* Inner solid arc */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-1/2 -translate-x-1/2 rounded-full border pointer-events-none"
          style={{
            width: 'calc(1.34 * var(--wheel-r))',
            aspectRatio: '1',
            bottom: 'calc(-0.67 * var(--wheel-r) + 1rem)',
            borderColor: 'var(--border-subtle)',
            clipPath: 'inset(-2px -2px 50% -2px)',
          }}
        />

        {/* Orbiting Skill Orbs */}
        {items.map((item, idx) => {
          let d = ((idx - safeIdx) % count + count) % count;
          if (d > count / 2) d -= count;

          const angle = (d * 19 * Math.PI) / 180;
          const visible = count >= 9 ? Math.abs(d) <= 4 : idx === safeIdx || Math.abs(d) <= Math.floor((count - 1) / 2);
          const isCurrent = d === 0;
          const tx = `calc(${Math.sin(angle).toFixed(3)} * var(--wheel-r))`;
          const ty = `calc(${(-Math.cos(angle)).toFixed(3)} * var(--wheel-r))`;
          const scale = isCurrent ? 1.18 : 1 - Math.abs(d) * 0.06;

          return (
            <button
              key={`${item.category}-${item.name}-${idx}`}
              type="button"
              onClick={() => pick(idx)}
              aria-label={item.name}
              aria-pressed={isCurrent}
              title={`${item.name} (${item.level}%)`}
              className={`skill-orb w-[3.3rem] h-[3.3rem] sm:w-[4.5rem] sm:h-[4.5rem] border font-mono text-[10px] sm:text-xs font-extrabold cursor-pointer ${
                isCurrent ? 'text-white border-white/85' : ''
              }`}
              style={{
                transform: `translate(${tx}, ${ty}) scale(${scale})`,
                opacity: visible ? 1 : 0,
                visibility: visible ? 'visible' : 'hidden',
                background: isCurrent
                  ? 'radial-gradient(circle, #d5182f, #7d0d1b)'
                  : 'radial-gradient(circle, #4d0a15, #17080a)',
                borderColor: isCurrent ? '#ffffff' : 'rgba(255, 82, 98, 0.35)',
                color: isCurrent ? '#ffffff' : 'var(--text-primary)',
                boxShadow: isCurrent ? '0 0 34px rgba(216, 24, 47, 0.65)' : 'none',
              }}
            >
              <OrbIcon name={item.name} short={item.short} />
            </button>
          );
        })}

        {/* Center Hub */}
        <div className="absolute left-1/2 bottom-1.5 sm:bottom-2 -translate-x-1/2 w-[min(94%,23rem)] text-center space-y-1 sm:space-y-1.5 z-10 px-1">
          <p
            className="text-[9.5px] sm:text-[10px] font-mono uppercase tracking-widest font-bold truncate"
            style={{ color: 'var(--accent-soft)' }}
          >
            {active.category}
          </p>
          <h3
            className="text-xl sm:text-4xl font-extrabold tracking-tight truncate"
            style={{ color: 'var(--text-primary)' }}
          >
            {active.name}
          </h3>
          <p className="text-[11px] sm:text-xs font-mono truncate" style={{ color: 'var(--text-muted)' }}>
            Proficiency: <strong style={{ color: 'var(--text-primary)' }}>{active.level}%</strong>
            {active.subtitle ? ` · ${active.subtitle}` : ''}
          </p>
          <div className="flex items-center justify-center gap-2 pt-1.5 sm:pt-2">
            <button
              type="button"
              onClick={() => pick(safeIdx - 1)}
              aria-label="Previous skill"
              className="btn-secondary w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => pick(safeIdx + 1)}
              aria-label="Next skill"
              className="btn-secondary w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex overflow-x-auto sm:flex-wrap items-center justify-start sm:justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4 pb-1 no-scrollbar -mx-1 px-1">
        {categories.map((cat) => {
          const isActive = active.category === cat;
          const firstIdx = items.findIndex((item) => item.category === cat);
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              onClick={() => pick(firstIdx)}
              className={`min-h-[36px] sm:min-h-0 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold shrink-0 cursor-pointer transition-all ${
                isActive ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}