import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { getIconComponent } from '../../../utils/iconMap';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';

export default function Services({ onRequestService }) {
  const { data } = usePortfolio();
  const { services, processSteps } = data;

  return (
    <section id="services" className="py-10 sm:py-20 overflow-x-clip">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-10">
        <SectionHeader
          tag="Services"
          title="Solutions For Your Business"
          subtitle="Clear deliverables, responsive communication, and production-ready code from idea to launch."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {services.map((svc, idx) => {
            const Icon = getIconComponent(svc.iconName);
            return (
              <ScrollReveal key={svc.id} variant="fade-up" delay={idx * 75} className="h-full min-w-0">
                <div className="glass-card glass-card-hover rounded-xl sm:rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-5 h-full min-w-0">
                  <div className="space-y-2.5 sm:space-y-3 min-w-0">
                    <div
                      className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        background: 'var(--bg-pill)',
                        borderColor: 'var(--border-accent)',
                        color: 'var(--accent-soft)',
                      }}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>

                    <div className="space-y-0.5 sm:space-y-1 min-w-0">
                      <h3
                        className="text-[13px] sm:text-base font-bold leading-snug break-words"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {svc.title}
                      </h3>
                      {svc.tagline && (
                        <p
                          className="text-[10px] sm:text-[11px] font-mono leading-snug break-words"
                          style={{ color: 'var(--accent-soft)' }}
                        >
                          {svc.tagline}
                        </p>
                      )}
                    </div>

                    <p
                      className="text-[11px] sm:text-xs leading-relaxed break-words"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {svc.description}
                    </p>

                    {svc.deliverables?.length > 0 && (
                      <ul className="space-y-1.5 pt-0.5 sm:pt-1">
                        {svc.deliverables.map((item, dIdx) => (
                          <li
                            key={`${item}-${dIdx}`}
                            className="flex items-start gap-1.5 sm:gap-2 text-[11px] leading-snug min-w-0"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="min-w-0 break-words">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestService?.(svc)}
                    className="inline-flex items-center justify-between sm:justify-start gap-1.5 min-h-[44px] text-xs font-bold hover:gap-2.5 transition-all cursor-pointer pt-2 border-t w-full"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--accent-soft)',
                    }}
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* 3-Step Client Process */}
        <ScrollReveal variant="scale" delay={80}>
          <div className="glass-card rounded-xl sm:rounded-3xl p-3.5 sm:p-8 min-w-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
              {processSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className={`space-y-1 sm:space-y-2 min-w-0 ${
                    idx > 0
                      ? 'border-t pt-3.5 md:border-t-0 md:pt-0 md:border-l md:pl-6'
                      : ''
                  }`}
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="text-[10px] sm:text-xs font-mono font-extrabold text-gradient">
                    STEP {item.step}
                  </span>
                  <h4
                    className="text-[13px] sm:text-base font-bold leading-snug break-words"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    className="text-[11px] sm:text-xs leading-relaxed break-words"
                    style={{ color: 'var(--text-muted)' }}
                  >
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