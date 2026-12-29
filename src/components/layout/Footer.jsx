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
      className="mt-12 border-t pt-10 pb-24 md:pb-10 no-print"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left space-y-1">
            <div className="font-extrabold text-lg tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {profile.brandMark || 'Saif'}
              <span className="text-gradient">.</span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {profile.cardRole} · {profile.location}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            {sections.hero && (
              <button type="button" onClick={() => jumpTo('home')} className="hover:text-violet-400 cursor-pointer">
                Home
              </button>
            )}
            {sections.about && (
              <button type="button" onClick={() => jumpTo('about')} className="hover:text-violet-400 cursor-pointer">
                About
              </button>
            )}
            {sections.services && (
              <button type="button" onClick={() => jumpTo('services')} className="hover:text-violet-400 cursor-pointer">
                Services
              </button>
            )}
            {sections.projects && (
              <button type="button" onClick={() => jumpTo('projects')} className="hover:text-violet-400 cursor-pointer">
                Projects
              </button>
            )}
            {sections.contact && (
              <button type="button" onClick={() => jumpTo('contact')} className="hover:text-violet-400 cursor-pointer">
                Contact
              </button>
            )}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div
          className="pt-5 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <p>
            © {new Date().getFullYear()} {profile.displayName || profile.name}. Crafted with React &amp; Tailwind CSS.
          </p>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 hover:text-violet-400 transition-colors cursor-pointer font-mono"
            >
              <Lock className="w-3 h-3" /> Admin CMS
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
