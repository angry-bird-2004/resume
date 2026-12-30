import React from 'react';
import {
  MapPin,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  ArrowDown,
} from 'lucide-react';
import saifCutout from '../../../assets/saif-cutout.webp';
import saifCutout709 from '../../../assets/saif-cutout-709.webp';
import { usePortfolio } from '../../../context/PortfolioContext';
import TypingRole from './TypingRole';
import ScrollReveal from '../../common/ScrollReveal';

const WORK_PRINCIPLES = [
  {
    title: 'Responsive UI',
    text: 'Clean React & Tailwind layouts crafted for mobile, tablet, and wide screens.',
  },
  {
    title: 'Solid APIs & Logic',
    text: 'Django REST integration, clean state hooks, and persistent client storage.',
  },
  {
    title: 'Fast MVP Delivery',
    text: 'Modular, maintainable code shipped on schedule with clear handoff.',
  },
];

export default function Hero({ onOpenResume }) {
  const { data } = usePortfolio();
  const { profile, techStack, sections } = data;

  const displayName = (profile.displayName || profile.name || 'Saif Ur Rehman').trim();
  const nameParts = displayName.split(/\s+/);
  const firstWord = nameParts[0] || displayName;
  const restWords = nameParts.slice(1).join(' ');
  const customPhoto = profile.photoUrl?.trim();
  const portraitSrc = customPhoto || saifCutout;

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip isolate pt-5 sm:pt-10 lg:pt-8"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(151, 14, 32, 0.34) 0%, rgba(74, 10, 19, 0.14) 30%, transparent 60%)',
      }}
    >
      {/* Main Hero Composition Wrapper */}
      <div className="relative overflow-hidden">
        {/* Desktop Ghost Watermark */}
        <div
          aria-hidden="true"
          className="hero-ghost hidden lg:block absolute z-0 left-1/2 -translate-x-1/2 bottom-[2%] text-[clamp(10rem,23vw,23rem)] leading-[0.78] whitespace-nowrap opacity-85"
        >
          {restWords || displayName}
        </div>

        {/* 3-Column Editorial Hero Grid */}
        <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)_minmax(0,0.72fr)] gap-5 lg:gap-4 items-end lg:min-h-[min(calc(100svh-4.5rem),700px)]">
          {/* Left Column: Intro */}
          <ScrollReveal
            variant="fade-right"
            duration={700}
            className="relative z-20 self-center text-center lg:text-left space-y-2.5 sm:space-y-3 pt-1 lg:py-6 min-w-0"
          >
            <p className="font-script text-[2.6rem] min-[380px]:text-5xl sm:text-6xl leading-[0.72] text-violet-400">
              Hello, I&apos;m
            </p>

            <h1
              className="font-display font-black text-[clamp(2.8rem,14vw,7.4rem)] leading-[0.83] tracking-tight break-words"
              style={{ color: 'var(--text-primary)' }}
            >
              <span className="block">{firstWord}</span>
              {restWords && <span className="block text-gradient">{restWords}</span>}
            </h1>

            <div className="flex items-center justify-center lg:justify-start gap-2 pt-0.5 min-w-0">
              <span
                className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-500 shrink-0"
                style={{ boxShadow: '0 0 12px rgba(216, 24, 47, 0.95)' }}
              />
              <TypingRole roles={profile.roles} />
            </div>

            <p
              className="text-[12.5px] min-[380px]:text-[13.5px] sm:text-base max-w-md mx-auto lg:mx-0 leading-relaxed break-words"
              style={{ color: 'var(--text-secondary)' }}
            >
              {profile.profileSummary}
            </p>

            <p
              className="inline-flex items-center justify-center lg:justify-start gap-1.5 text-[10.5px] sm:text-xs font-mono uppercase tracking-wider max-w-full"
              style={{ color: 'var(--text-muted)' }}
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-400 shrink-0" />
              <span className="truncate">Based in {profile.location}</span>
            </p>

            {/* Primary Buttons */}
            <div className="grid grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5 pt-2 max-w-sm mx-auto lg:mx-0 lg:max-w-none">
              {sections.projects && (
                <button
                  type="button"
                  onClick={() => jumpTo('projects')}
                  className="btn-primary min-h-[44px] px-3 sm:px-6 py-2.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap"
                >
                  View Work
                </button>
              )}
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-secondary min-h-[44px] px-3 sm:px-6 py-2.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-400 shrink-0" />
                <span>Resume</span>
              </button>
            </div>

            {/* Circular Social Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1.5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="btn-secondary w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center hover:text-violet-400 shrink-0"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="btn-secondary w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center hover:text-violet-400 shrink-0"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="btn-secondary w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center hover:text-violet-400 shrink-0"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="btn-secondary w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center hover:text-emerald-400 shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>

          {/* Center Column: Masked Portrait with soft borderless glow */}
          <ScrollReveal
            variant="scale"
            delay={80}
            duration={750}
            className="relative z-10 self-end justify-self-center w-full flex items-end justify-center pt-2 lg:pt-0 lg:w-[116%] lg:-mx-[8%]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-0 h-3/4 rounded-full blur-3xl opacity-45"
              style={{
                background:
                  'radial-gradient(circle at 50% 68%, rgba(216, 24, 47, 0.36), rgba(151, 14, 32, 0.12) 55%, transparent 78%)',
              }}
            />
            <div
              aria-hidden="true"
              className="hero-ghost lg:hidden absolute z-0 left-1/2 -translate-x-1/2 bottom-[14%] text-[clamp(4.2rem,24vw,8.5rem)] leading-[0.8] whitespace-nowrap opacity-80"
            >
              {restWords || displayName}
            </div>

            <img
              src={portraitSrc}
              srcSet={!customPhoto ? `${saifCutout709} 709w, ${saifCutout} 1417w` : undefined}
              sizes={!customPhoto ? '(max-width: 900px) 92vw, 680px' : undefined}
              alt={`${displayName}, portrait`}
              fetchPriority="high"
              className="hero-portrait-mask relative z-10 w-auto max-w-[92%] sm:max-w-full h-[19rem] min-[380px]:h-[22rem] sm:h-[30rem] lg:h-[min(calc(100svh-4rem),660px)] object-contain object-bottom block lg:scale-[1.16] origin-bottom"
            />
          </ScrollReveal>

          {/* Right Column: How I Work Quote + Clean Principles */}
          <ScrollReveal
            variant="fade-left"
            delay={140}
            duration={700}
            className="relative z-20 self-center space-y-3 sm:space-y-4 pb-4 lg:py-8 min-w-0"
          >
            <blockquote
              className="glass-card rounded-2xl p-4 sm:p-5 border space-y-1.5 text-center lg:text-left"
              style={{ borderColor: 'var(--border-accent)' }}
            >
              <p
                className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest"
                style={{ color: 'var(--accent-soft)' }}
              >
                How I work
              </p>
              <p
                className="text-[14px] sm:text-lg font-bold leading-snug break-words"
                style={{ color: 'var(--text-primary)' }}
              >
                “Own the feature, from idea to deployment.”
              </p>
            </blockquote>

            <ul className="grid grid-cols-1 min-[480px]:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4 lg:gap-5 px-1">
              {WORK_PRINCIPLES.map((item) => (
                <li
                  key={item.title}
                  className="relative pl-5 space-y-0.5 sm:space-y-1 min-w-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 text-sm font-mono font-extrabold text-violet-400"
                  >
                    +
                  </span>
                  <b
                    className="block text-[11px] sm:text-xs font-mono uppercase tracking-wider break-words"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </b>
                  <p
                    className="text-[11px] sm:text-xs leading-relaxed break-words"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Credential Strip */}
      <div
        className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-3 sm:py-4 border-t flex flex-col min-[480px]:flex-row flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-center min-[480px]:text-left"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
      >
        <div className="flex flex-wrap items-center justify-center min-[480px]:justify-start gap-x-4 sm:gap-x-6 gap-y-1 min-w-0">
          <span className="break-words">{profile.degreeTag}</span>
          <span className="break-words">{profile.location}</span>
          <span className="hidden sm:inline">{profile.cardRole}</span>
        </div>

        {sections.projects && (
          <button
            type="button"
            onClick={() => jumpTo('projects')}
            className="inline-flex items-center gap-1.5 min-h-[36px] font-semibold hover:text-violet-400 transition-colors cursor-pointer"
            style={{ color: 'var(--text-primary)' }}
          >
            <span>Explore selected works</span>
            <ArrowDown className="w-3.5 h-3.5 shrink-0" />
          </button>
        )}
      </div>

      {/* Editable Tech Stack Strip */}
      {techStack?.length > 0 && (
        <div
          className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-6 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3">
            {techStack.map((tech) => (
              <div
                key={tech.label}
                className="glass-card glass-card-hover px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl flex items-center gap-1.5 sm:gap-2 min-w-0"
              >
                <span
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md border text-[9px] sm:text-[10px] font-mono font-extrabold flex items-center justify-center shrink-0 ${tech.badge}`}
                >
                  {tech.short}
                </span>
                <span
                  className="text-[11px] sm:text-xs font-semibold truncate"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {tech.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}