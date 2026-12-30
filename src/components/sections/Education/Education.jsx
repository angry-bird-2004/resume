import React, { useState, useMemo, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';

const extractYears = (period = '') => {
  const matches = String(period).match(/\d{4}/g);
  if (!matches) return [0, 0];
  const start = parseInt(matches[0], 10);
  const end = matches[1] ? parseInt(matches[1], 10) : start;
  return [start, end];
};

const rankPeriod = (item) => {
  const text = `${item?.period || ''} ${item?.status || ''}`.toLowerCase();
  if (/present|current|ongoing|enrolled|in progress/.test(text)) return [9999, 9999];
  return extractYears(item?.period);
};

const getItemKey = (item, idx) =>
  item?.id ?? `${item?.degree || 'edu'}-${item?.period || ''}-${idx}`;

export default function Education() {
  const { data } = usePortfolio();
  const [selectedKey, setSelectedKey] = useState(null);

  const taggedEducation = useMemo(() => {
    const raw = data?.education || [];
    return raw.map((item, idx) => ({
      item,
      key: getItemKey(item, idx),
      order: idx,
    }));
  }, [data?.education]);

  // Mobile: Descending (newest first)
  const mobileEducation = useMemo(
    () =>
      [...taggedEducation].sort((a, b) => {
        const [aStart, aEnd] = rankPeriod(a.item);
        const [bStart, bEnd] = rankPeriod(b.item);
        if (bStart !== aStart) return bStart - aStart;
        if (bEnd !== aEnd) return bEnd - aEnd;
        return a.order - b.order;
      }),
    [taggedEducation]
  );

  // Desktop / Laptop: Ascending (oldest first left -> right)
  const desktopEducation = useMemo(
    () =>
      [...taggedEducation].sort((a, b) => {
        const [aStart, aEnd] = rankPeriod(a.item);
        const [bStart, bEnd] = rankPeriod(b.item);
        if (aStart !== bStart) return aStart - bStart;
        if (aEnd !== bEnd) return aEnd - bEnd;
        return a.order - b.order;
      }),
    [taggedEducation]
  );

  useEffect(() => {
    if (taggedEducation.length === 0) return;
    const exists = taggedEducation.some((entry) => entry.key === selectedKey);
    if (!exists) {
      setSelectedKey(desktopEducation[0]?.key ?? taggedEducation[0].key);
    }
  }, [taggedEducation, desktopEducation, selectedKey]);

  if (taggedEducation.length === 0) return null;

  const activeEntry =
    taggedEducation.find((entry) => entry.key === selectedKey) ||
    desktopEducation[0] ||
    taggedEducation[0];
  const active = activeEntry.item;

  return (
    <section id="education" className="py-10 sm:py-20 scroll-mt-16 sm:scroll-mt-20 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Journey"
          title="My Journey"
          subtitle="Education and academic milestones — tap any point to explore."
        />

        <ScrollReveal variant="fade-up" delay={60}>
          {/* Desktop/Tablet S-Curve (Ascending: oldest -> newest) */}
          <div className="hidden sm:block relative overflow-x-auto no-scrollbar pb-2">
            <div className="relative h-44 min-w-[640px]">
              <svg
                viewBox="0 0 1000 130"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-x-0 top-8 w-full h-24 pointer-events-none"
              >
                <path
                  d="M83 30C166 30 166 100 250 100S333 30 417 30 500 100 583 100 666 30 750 30 833 100 917 100"
                  fill="none"
                  stroke="url(#journeyCurveGrad)"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
                <defs>
                  <linearGradient id="journeyCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#970e20" />
                    <stop offset="50%" stopColor="#e0213a" />
                    <stop offset="100%" stopColor="#e6c07a" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative h-full flex items-center justify-around px-4 lg:px-6">
                {desktopEducation.map(({ item, key }, idx) => {
                  const isCurrent = key === activeEntry.key;
                  const topClass = idx % 2 === 0 ? 'translate-y-[-1.6rem]' : 'translate-y-[2.1rem]';
                  return (
                    <button
                      key={`wave-node-${key}`}
                      type="button"
                      aria-pressed={isCurrent}
                      onClick={() => setSelectedKey(key)}
                      className={`group flex flex-col items-center gap-1.5 w-36 lg:w-44 min-w-0 text-center transition-all cursor-pointer ${topClass}`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                          isCurrent ? 'scale-125 border-white' : 'border-violet-400 group-hover:scale-110'
                        }`}
                        style={{
                          background: isCurrent ? '#d8182f' : 'var(--bg-base)',
                          boxShadow: isCurrent ? '0 0 18px rgba(216, 24, 47, 0.95)' : 'none',
                        }}
                      />
                      <span
                        className="font-mono text-[10px] font-bold tracking-widest opacity-70"
                        style={{ color: isCurrent ? 'var(--accent-soft)' : 'var(--text-muted)' }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="font-display font-black text-2xl leading-none"
                        style={{ color: isCurrent ? 'var(--text-primary)' : 'var(--text-muted)' }}
                      >
                        {item.period}
                      </span>
                      <span
                        className="text-xs leading-tight line-clamp-1 max-w-full"
                        style={{ color: isCurrent ? 'var(--accent-soft)' : 'var(--text-muted)' }}
                      >
                        {item.degree}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Vertical Timeline Rail + Stacked Cards (Descending: newest -> oldest) */}
          <div className="relative sm:hidden pl-6 space-y-3.5 pb-20">
            <div
              aria-hidden="true"
              className="absolute left-[9px] top-3 bottom-24 w-[2px] rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, rgba(224,33,58,0.9) 0%, rgba(167,139,250,0.55) 60%, rgba(151,14,32,0.35) 100%)',
              }}
            />

            {mobileEducation.map(({ item, key }) => {
              const isCurrent = key === activeEntry.key;
              const isCompleted = /completed/i.test(item.status || '');
              const ringColor = isCurrent ? '#e0213a' : isCompleted ? '#10b981' : '#8b5cf6';

              return (
                <button
                  key={`mob-card-${key}`}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setSelectedKey(key)}
                  className="relative w-full text-left glass-card rounded-2xl p-4 border transition-all duration-200 cursor-pointer active:scale-[0.99] min-w-0"
                  style={{
                    borderColor: isCurrent ? 'var(--border-accent)' : 'var(--border-subtle)',
                    boxShadow: isCurrent ? '0 0 0 1px rgba(224, 33, 58, 0.28)' : 'none',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] top-5 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-transform duration-200"
                    style={{
                      borderColor: ringColor,
                      background: 'var(--bg-base)',
                      transform: isCurrent ? 'scale(1.2)' : 'scale(1)',
                      boxShadow: isCurrent ? `0 0 12px ${ringColor}` : 'none',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: ringColor }}
                    />
                  </span>

                  <p
                    className="font-mono text-[10px] font-semibold tracking-wider uppercase"
                    style={{ color: isCurrent ? 'var(--accent-soft)' : 'var(--text-muted)' }}
                  >
                    {item.period}
                  </p>

                  <h3
                    className="mt-1 font-extrabold text-[15px] leading-snug break-words"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.degree}
                  </h3>

                  <p
                    className="mt-1 text-xs flex items-start gap-1.5 leading-relaxed break-words"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                    <span className="min-w-0">{item.institution}</span>
                  </p>

                  {item.status && (
                    <span
                      className={`mt-3 inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold border ${
                        item.statusStyle ||
                        (isCompleted
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                          : 'bg-violet-500/15 text-violet-300 border-violet-400/30')
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop/Tablet Active Milestone Card */}
          {active && (
            <div
              key={`mile-${activeEntry.key}`}
              aria-live="polite"
              className="hidden sm:block glass-card rounded-3xl p-8 mt-6 animate-fadeIn border space-y-3 min-w-0"
              style={{ borderColor: 'var(--border-accent)' }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center px-3 py-1 rounded-lg text-[11px] font-mono font-bold border"
                  style={{
                    background: 'var(--bg-pill)',
                    borderColor: 'var(--border-accent)',
                    color: 'var(--accent-soft)',
                  }}
                >
                  {active.period}
                </span>
                {active.status && (
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold border ${
                      active.statusStyle || 'bg-violet-500/15 text-violet-300 border-violet-400/30'
                    }`}
                  >
                    {active.status}
                  </span>
                )}
              </div>

              <h3
                className="font-display font-black text-4xl leading-[1.02] break-words"
                style={{ color: 'var(--text-primary)' }}
              >
                {active.degree}
              </h3>

              <p
                className="text-base flex items-center gap-2 min-w-0 leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <GraduationCap className="w-4 h-4 text-violet-400 shrink-0" />
                <span className="min-w-0 break-words">{active.institution}</span>
              </p>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}