import React from 'react';
import { ArrowRight, Mail, MessageSquare, Github, Linkedin, Copy } from 'lucide-react';
import { TECH_STACK } from '../../../data/portfolioData';
import { usePortfolio } from '../../../context/PortfolioContext';
import TypingRole from './TypingRole';
import ProfileCard from './ProfileCard';
import ScrollReveal from '../../common/ScrollReveal';

export default function Hero({ onCopy }) {
  const { data } = usePortfolio();
  const { profile, sections } = data;

  const displayName = profile.displayName || profile.name || 'Saif Ur Rehman';
  const nameParts = displayName.trim().split(' ');
  const lastWord = nameParts.length > 1 ? nameParts.pop() : '';
  const firstPart = nameParts.join(' ');

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-10 pb-8 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16 overflow-x-clip">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <ScrollReveal variant="fade-right" duration={700} className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Freelance &amp; Full-Time Roles · {profile.location}
            </div>

            <div className="space-y-1.5">
              <p className="text-base sm:text-lg font-medium" style={{ color: 'var(--text-muted)' }}>
                Hi, I&apos;m
              </p>
              <h1
                className="text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-[58px] xl:text-[66px] font-extrabold tracking-tight leading-[1.07]"
                style={{ color: 'var(--text-primary)' }}
              >
                {firstPart}{' '}
                {lastWord && <span className="text-gradient">{lastWord}</span>}
              </h1>
            </div>

            <TypingRole roles={profile.roles} />

            <p
              className="text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {profile.profileSummary}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-2">
              {sections.projects && (
                <button
                  type="button"
                  onClick={() => jumpTo('projects')}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl btn-primary text-sm font-bold cursor-pointer"
                >
                  View My Work <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {sections.contact && (
                <button
                  type="button"
                  onClick={() => jumpTo('contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl btn-secondary text-sm font-bold cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-violet-400" /> Contact Me
                </button>
              )}
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border border-emerald-400/35 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp
              </a>
            </div>

            {/* Social Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
              <button
                type="button"
                onClick={() => onCopy?.(profile.email, 'Email Address')}
                className="btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Email
              </button>
            </div>
          </ScrollReveal>

          {/* Right Column: Circular Portrait */}
          <ScrollReveal variant="scale" delay={120} duration={750} className="lg:col-span-5">
            <ProfileCard size="hero" />
          </ScrollReveal>
        </div>

        {/* Technologies Strip */}
        <ScrollReveal variant="fade-up" delay={100} className="mt-12 sm:mt-16">
          <div
            className="pt-8 border-t text-center space-y-5"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <p
              className="text-xs font-mono uppercase tracking-[0.2em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Technologies I Work With
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              {TECH_STACK.map((tech, idx) => (
                <div
                  key={tech.label}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                  className="glass-card glass-card-hover px-3.5 py-2 rounded-xl flex items-center gap-2"
                >
                  <span
                    className={`w-6 h-6 rounded-md border text-[10px] font-mono font-extrabold flex items-center justify-center ${tech.badge}`}
                  >
                    {tech.short}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    {tech.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
