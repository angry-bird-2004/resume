import React from 'react';
import { GraduationCap } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';

export default function Education() {
  const { data } = usePortfolio();
  const { education } = data;

  return (
    <section id="education" className="py-14 sm:py-20">
      <div className="max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Education"
          title="Academic Journey"
          subtitle="Structured computer science foundation backing every project I deliver."
        />

        {/* Glowing Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-5 sm:space-y-6">
          <div
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-0.5 rounded-full"
            style={{
              background: 'linear-gradient(to bottom, #7c3aed, #38bdf8, rgba(124,58,237,0.15))',
            }}
          />

          {education.map((item, idx) => (
            <ScrollReveal key={`${item.degree}-${idx}`} variant="fade-left" delay={idx * 100} className="relative">
              {/* Glowing Node */}
              <div
                className="absolute -left-[21px] sm:-left-[30px] top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                style={{
                  background: 'var(--bg-base)',
                  borderColor: item.accent === 'emerald' ? '#10b981' : '#8b5cf6',
                  boxShadow:
                    item.accent === 'emerald'
                      ? '0 0 14px rgba(16,185,129,0.65)'
                      : '0 0 14px rgba(139,92,246,0.65)',
                }}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    item.accent === 'emerald' ? 'bg-emerald-400' : 'bg-violet-400'
                  }`}
                />
              </div>

              <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className="p-2.5 rounded-xl border shrink-0 hidden sm:flex"
                    style={{
                      background: 'var(--bg-pill)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--accent-soft)',
                    }}
                  >
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span
                      className="text-[11px] font-mono font-bold"
                      style={{ color: 'var(--accent-soft)' }}
                    >
                      {item.period}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                      {item.degree}
                    </h3>
                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                      {item.institution}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border shrink-0 self-start sm:self-center ${
                    item.statusStyle || 'bg-violet-500/15 text-violet-300 border-violet-400/30'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
