import React from 'react';
import { FileText, MapPin, Languages, Mail } from 'lucide-react';
import { KPI_STATS } from '../../../data/portfolioData';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';
import AnimatedCounter from '../../common/AnimatedCounter';
import ProfileCard from '../Hero/ProfileCard';

export default function About({ onOpenResume }) {
  const { data } = usePortfolio();
  const { profile, sections } = data;

  return (
    <section id="about" className="py-14 sm:py-20">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="About Me"
          title="Building Reliable Digital Products"
          subtitle="Focused on clean frontend architecture, responsive design, and fast business execution."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait Spotlight */}
          <ScrollReveal variant="fade-right" delay={60} className="lg:col-span-4">
            <ProfileCard size="about" />
          </ScrollReveal>

          {/* Bio + KPIs */}
          <ScrollReveal variant="fade-left" delay={120} className="lg:col-span-8 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {profile.aboutLong || profile.profileSummary}
            </p>

            {/* 4 KPI Stat Cards with Animated Counters */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
              {KPI_STATS.map((stat, idx) => (
                <ScrollReveal key={stat.label} variant="scale" delay={idx * 70}>
                  <div className="glass-card glass-card-hover rounded-2xl p-4 space-y-1 text-center sm:text-left h-full">
                    <p className="text-2xl sm:text-3xl font-extrabold text-gradient">
                      <AnimatedCounter value={stat.value} />
                    </p>
                    <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                      {stat.label}
                    </p>
                    <p className="text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                      {stat.detail}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-violet-400 shrink-0" />
                {profile.fullLocation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Languages className="w-4 h-4 text-sky-400 shrink-0" />
                {profile.languages}
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-primary text-xs sm:text-sm font-bold cursor-pointer"
              >
                <FileText className="w-4 h-4" /> View &amp; Download CV
              </button>
              {sections.contact && (
                <button
                  type="button"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-secondary text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-violet-400" /> Discuss a Project
                </button>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
