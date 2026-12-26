import React from 'react';
import { Lock } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function Footer({ onOpenAdmin }) {
  const { data } = usePortfolio();
  const { profile } = data;

  return (
    <footer className="mt-8 border-t-2 border-[#14171F] bg-[#14171F] text-slate-300 pt-7 pb-24 md:pb-8 text-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-slate-300">
          © {new Date().getFullYear()}{' '}
          <strong className="text-white">{profile.name}</strong>. Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-slate-300">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#34D399] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-[#FDA4AF] transition-colors"
          >
            Gmail
          </a>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Open Admin CMS"
            >
              <Lock className="w-3 h-3" /> Admin
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
