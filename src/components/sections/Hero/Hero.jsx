import React from 'react';
import { FileText, MessageSquare, Mail, Github, Linkedin, Copy, ArrowUpRight } from 'lucide-react';
import { KPI_STATS } from '../../../data/portfolioData';
import { usePortfolio } from '../../../context/PortfolioContext';
import TypingRole from './TypingRole';
import ProfileCard from './ProfileCard';

export default function Hero({ onCopy, onOpenResume }) {
  const { data } = usePortfolio();
  const { profile } = data;

  return (
    <section id="about" className="pt-8 pb-6 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FDECE8] border border-[#E85D3F]/40 text-[#E85D3F] text-[11px] font-bold uppercase tracking-wide">
            ★ Available for Frontend &amp; React Roles · {profile.location}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#14171F] leading-[1.03] tracking-tight">
            CRAFTING HIGH-PERFORMANCE
            <br />
            INTERACTIVE WEB APPS
          </h1>

          <TypingRole roles={profile.roles} />

          <p className="text-sm sm:text-base text-[#14171F]/80 max-w-2xl leading-relaxed">
            Hi, I&apos;m <strong className="text-[#14171F]">{profile.displayName || profile.name}</strong> —{' '}
            {profile.profileSummary}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold neo-btn cursor-pointer"
            >
              <FileText className="w-4 h-4" /> View Resume
            </button>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#14171F] hover:bg-black text-white text-xs font-bold neo-btn"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp Direct
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FDECE8] border-[#E85D3F] text-[#E85D3F] text-xs font-bold neo-btn"
            >
              <Mail className="w-4 h-4" /> Email Me
            </a>
          </div>

          {/* Secondary Links */}
          <div className="flex flex-wrap gap-2">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F6F5F0] text-[#14171F] text-xs font-bold neo-btn"
            >
              <Github className="w-3.5 h-3.5" /> GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F6F5F0] text-[#14171F] text-xs font-bold neo-btn"
            >
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn <ArrowUpRight className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={() => onCopy?.(profile.email, 'Gmail Address')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F6F5F0] text-[#14171F] text-xs font-bold neo-btn cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Gmail
            </button>
          </div>
        </div>

        {/* Right Column: Profile Card + 3 KPI Cards */}
        <div className="lg:col-span-5 space-y-4">
          <ProfileCard onOpenResume={onOpenResume} onCopy={onCopy} />

          <div className="grid grid-cols-3 gap-3">
            {KPI_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#14171F] text-white rounded-xl p-3 sm:p-3.5 border-2 border-[#14171F] shadow-[4px_4px_0px_#2563EB]"
              >
                <div className={`text-lg sm:text-2xl font-black ${stat.valueColor}`}>
                  {stat.value}
                </div>
                <div className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider mt-0.5">
                  {stat.label}
                </div>
                <p className="text-[10px] text-slate-300 mt-1 leading-snug hidden sm:block">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
