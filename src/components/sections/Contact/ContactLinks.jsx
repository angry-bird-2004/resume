import React from 'react';
import { MessageSquare, Mail, Phone, Linkedin, Github, ExternalLink, Copy } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export default function ContactLinks({ onCopy }) {
  const { data } = usePortfolio();
  const { profile } = data;

  const links = [
    {
      label: 'WhatsApp Chat',
      value: profile.phoneDisplay,
      href: profile.whatsappUrl,
      icon: MessageSquare,
      external: true,
      iconBg: 'bg-[#D1FAE5] text-[#047857] border-[#10B981]/40',
      copyValue: profile.phoneDisplay,
    },
    {
      label: 'Gmail',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
      iconBg: 'bg-[#FDECE8] text-[#E85D3F] border-[#E85D3F]/40',
      copyValue: profile.email,
    },
    {
      label: 'Phone Call',
      value: profile.phoneDisplay,
      href: `tel:${profile.phone}`,
      icon: Phone,
      external: false,
      iconBg: 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/40',
      copyValue: profile.phoneDisplay,
    },
    {
      label: 'LinkedIn Profile',
      value: profile.linkedinHandle || profile.linkedinUrl,
      href: profile.linkedinUrl,
      icon: Linkedin,
      external: true,
      iconBg: 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/40',
    },
    {
      label: 'GitHub Profile',
      value: profile.githubHandle || profile.githubUrl,
      href: profile.githubUrl,
      icon: Github,
      external: true,
      iconBg: 'bg-[#F6F5F0] text-[#14171F] border-[#14171F]/40',
    },
  ];

  return (
    <div className="lg:col-span-5 space-y-3">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <div
            key={link.label}
            className="bg-white neo-box neo-card-hover rounded-2xl p-3.5 sm:p-4 flex items-center gap-3"
          >
            <a
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-3.5 flex-1 min-w-0 group"
            >
              <div className={`p-2.5 rounded-xl border-[1.5px] ${link.iconBg} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden min-w-0 flex-1">
                <p className="text-[10px] font-mono font-bold uppercase text-[#14171F]/55">
                  {link.label}
                </p>
                <p className="text-sm font-bold text-[#14171F] group-hover:text-[#2563EB] truncate transition-colors">
                  {link.value}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-[#14171F]/40 group-hover:text-[#2563EB] shrink-0 transition-colors" />
            </a>

            {link.copyValue && onCopy && (
              <button
                type="button"
                onClick={() => onCopy(link.copyValue, link.label)}
                aria-label={`Copy ${link.label}`}
                title={`Copy ${link.label}`}
                className="p-2 rounded-lg bg-[#F6F5F0] border border-[#14171F]/25 text-[#14171F]/70 hover:text-[#14171F] hover:bg-[#DBEAFE] transition-colors shrink-0 cursor-pointer"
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
