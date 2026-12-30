import React from 'react';
import { FileText, MapPin, Languages, Mail } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';
import AnimatedCounter from '../../common/AnimatedCounter';

export default function About({ onOpenResume }) {
  const { data } = usePortfolio();
  const { profile, sections, stats } = data;

  return (
    <section id="about" className="py-10 sm:py-20 overflow-x-clip">
      <div className="max-w-5xl 2xl:max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader
          tag="About Me"
          title="Building Reliable Digital Products"
          subtitle="Focused on clean frontend architecture, responsive design, and fast business execution."
        />

        <ScrollReveal variant="fade-up" delay={80} className="space-y-5 sm:space-y-6 text-center min-w-0">
          <p
            className="text-xs sm:text-base max-w-3xl mx-auto leading-relaxed break-words"
            style={{ color: 'var(--text-secondary)' }}
          >
            {profile.aboutLong || profile.profileSummary}
          </p>

          {/* 4 KPI Stat Cards with Animated Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 text-center">
            {stats.map((stat, idx) => (
              <ScrollReveal key={stat.label} variant="scale" delay={idx * 70} className="min-w-0">
                <div className="glass-card glass-card-hover rounded-xl sm:rounded-2xl p-3 sm:p-5 space-y-1 h-full min-w-0 flex flex-col justify-center">
                  <p className="text-xl sm:text-3xl font-extrabold text-gradient leading-tight">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p
                    className="text-[11px] sm:text-xs font-bold leading-snug break-words"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-[10px] sm:text-[11px] leading-snug break-words"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {stat.detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Meta Info */}
          <div
            className="flex flex-col min-[420px]:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="inline-flex items-center gap-1.5 min-w-0 break-words">
              <MapPin className="w-4 h-4 text-violet-400 shrink-0" />
              <span>{profile.fullLocation}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 min-w-0 break-words">
              <Languages className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{profile.languages}</span>
            </span>
          </div>

          {/* Actions */}
          <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center justify-center gap-2.5 sm:gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl btn-primary text-xs sm:text-sm font-bold cursor-pointer w-full min-[420px]:w-auto"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>View &amp; Download CV</span>
            </button>
            {sections.contact && (
              <button
                type="button"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl btn-secondary text-xs sm:text-sm font-bold cursor-pointer w-full min-[420px]:w-auto"
              >
                <Mail className="w-4 h-4 text-violet-400 shrink-0" />
                <span>Discuss a Project</span>
              </button>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}