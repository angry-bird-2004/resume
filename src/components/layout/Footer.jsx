import React from 'react';
import { Github, Linkedin, Mail, MessageSquare, Lock } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function Footer({ onOpenAdmin }) {
  const { data } = usePortfolio();
  const { profile, sections } = data;

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative mt-10 sm:mt-14 border-t pt-8 sm:pt-10 pb-20 md:pb-10 no-print overflow-x-clip"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Subtle top accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] opacity-60"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--accent-soft), transparent)',
        }}
      />

      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          {/* Brand */}
          <div className="text-center md:text-left space-y-1 min-w-0">
            <div
              className="font-extrabold text-lg tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {profile.brandMark || 'Saif'}
              <span className="text-gradient">.</span>
            </div>
            <p className="text-[11px] sm:text-xs break-words" style={{ color: 'var(--text-muted)' }}>
              {profile.cardRole} · {profile.location}
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-secondary w-10 h-10 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center hover:text-violet-400 shrink-0"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-secondary w-10 h-10 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center hover:text-violet-400 shrink-0"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="btn-secondary w-10 h-10 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center hover:text-emerald-400 shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="btn-secondary w-10 h-10 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center hover:text-violet-400 shrink-0"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
    
      </div>
    </footer>
  );
}