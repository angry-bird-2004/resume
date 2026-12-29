import React from 'react';
import { MessageSquare, Mail, Phone, Linkedin, Github, ExternalLink, Copy } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export default function ContactLinks({ onCopy }) {
  const { data } = usePortfolio();
  const { profile } = data;

  const links = [
    {
      label: 'WhatsApp',
      value: profile.phoneDisplay,
      href: profile.whatsappUrl,
      icon: MessageSquare,
      external: true,
      iconClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-400/25',
      copyValue: profile.phoneDisplay,
    },
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
      iconClass: 'bg-violet-500/15 text-violet-400 border-violet-400/25',
      copyValue: profile.email,
    },
    {
      label: 'Phone',
      value: profile.phoneDisplay,
      href: `tel:${profile.phone}`,
      icon: Phone,
      external: false,
      iconClass: 'bg-sky-500/15 text-sky-400 border-sky-400/25',
      copyValue: profile.phoneDisplay,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedinHandle || profile.linkedinUrl,
      href: profile.linkedinUrl,
      icon: Linkedin,
      external: true,
      iconClass: 'bg-indigo-500/15 text-indigo-400 border-indigo-400/25',
    },
    {
      label: 'GitHub',
      value: profile.githubHandle || profile.githubUrl,
      href: profile.githubUrl,
      icon: Github,
      external: true,
      iconClass: 'bg-purple-500/15 text-purple-400 border-purple-400/25',
    },
  ];

  return (
    <div className="space-y-3">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <div
            key={link.label}
            className="glass-card glass-card-hover rounded-2xl p-3.5 sm:p-4 flex items-center gap-3"
          >
            <a
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-3.5 flex-1 min-w-0 group"
            >
              <div className={`p-2.5 rounded-xl border ${link.iconClass} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden min-w-0 flex-1">
                <p className="text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  {link.label}
                </p>
                <p className="text-sm font-bold truncate group-hover:text-violet-400 transition-colors" style={{ color: 'var(--text-primary)' }}>
                  {link.value}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:text-violet-400 shrink-0 transition-all" />
            </a>

            {link.copyValue && onCopy && (
              <button
                type="button"
                onClick={() => onCopy(link.copyValue, link.label)}
                aria-label={`Copy ${link.label}`}
                title={`Copy ${link.label}`}
                className="btn-secondary p-2 rounded-xl shrink-0 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
