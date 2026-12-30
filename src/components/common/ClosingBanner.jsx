import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { MOTTO_QUOTE } from '../../data/portfolioData';
import { usePortfolio } from '../../context/PortfolioContext';
import ScrollReveal from './ScrollReveal';

export default function ClosingBanner() {
  const { data } = usePortfolio();
  const { profile } = data;
  const fullName = profile.displayName || profile.name || 'Saif Ur Rehman';

  return (
    <section
      className="py-16 sm:py-24 px-4 sm:px-6 text-center relative overflow-hidden no-print"
      style={{
        background:
          'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(151, 14, 32, 0.28), transparent 70%)',
      }}
    >
      <ScrollReveal variant="scale" duration={700} className="max-w-5xl mx-auto space-y-6">
        <p
          aria-hidden="true"
          className="text-4xl min-[400px]:text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight uppercase select-none text-gradient opacity-90 leading-none"
        >
          {fullName}
        </p>

        <div className="flex items-center justify-center gap-3">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="btn-secondary w-11 h-11 rounded-full flex items-center justify-center"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="btn-secondary w-11 h-11 rounded-full flex items-center justify-center"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="btn-secondary w-11 h-11 rounded-full flex items-center justify-center"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p
          className="text-lg sm:text-2xl italic font-serif max-w-xl mx-auto"
          style={{ color: 'var(--text-secondary)' }}
        >
          “{profile.mottoQuote || MOTTO_QUOTE}”
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-widest hover:text-violet-400 transition-colors cursor-pointer pt-2"
          style={{ color: 'var(--text-muted)' }}
        >
          Back to top <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </ScrollReveal>
    </section>
  );
}
