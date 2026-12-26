import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../../../data/portfolioData';
import { usePortfolio } from '../../../context/PortfolioContext';
import { getIconComponent } from '../../../utils/iconMap';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';

export default function Services({ onRequestService }) {
  const { data } = usePortfolio();
  const { services } = data;

  return (
    <section id="services" className="py-14 sm:py-20">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <SectionHeader
          tag="Services"
          title="Solutions For Your Business"
          subtitle="Clear deliverables, responsive communication, and production-ready code from idea to launch."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((svc, idx) => {
            const Icon = getIconComponent(svc.iconName);
            return (
              <ScrollReveal key={svc.id} variant="fade-up" delay={idx * 75} className="h-full">
                <div className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between gap-5 h-full">
                <div className="space-y-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border"
                    style={{
                      background: 'var(--bg-pill)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--accent-soft)',
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      {svc.title}
                    </h3>
                    {svc.tagline && (
                      <p className="text-[11px] font-mono" style={{ color: 'var(--accent-soft)' }}>
                        {svc.tagline}
                      </p>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {svc.description}
                  </p>
                  {svc.deliverables?.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {svc.deliverables.map((item, idx) => (
                        <li
                          key={`${item}-${idx}`}
                          className="flex items-center gap-2 text-[11px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onRequestService?.(svc)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold hover:gap-2.5 transition-all cursor-pointer pt-2 border-t"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-soft)',
                  }}
                >
                  Request Service <ArrowRight className="w-3.5 h-3.5" />
                </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* 3-Step Client Process */}
        <ScrollReveal variant="scale" delay={80}>
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className={`space-y-2 ${idx > 0 ? 'md:border-l md:pl-6' : ''}`}
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="text-xs font-mono font-extrabold text-gradient">
                    STEP {item.step}
                  </span>
                  <h4 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
