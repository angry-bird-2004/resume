import React from 'react';
import { Github, Play, ExternalLink } from 'lucide-react';
import { getIconComponent } from '../../../utils/iconMap';
import { usePortfolio } from '../../../context/PortfolioContext';

export default function ProjectCard({ project, onOpenDemo, onInquire }) {
  const { data } = usePortfolio();
  const Icon = getIconComponent(project.iconName);
  const codeUrl = project.repoUrl || data.profile.githubUrl;

  return (
    <article className="bg-white neo-box neo-card-hover rounded-2xl overflow-hidden flex flex-col justify-between">
      <div>
        <div className="bg-[#14171F] text-white p-5 flex items-start justify-between gap-3 border-b-2 border-[#14171F]">
          <div className="space-y-1.5 min-w-0">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#2563EB]/25 text-[#38BDF8] text-[10px] font-mono font-bold border border-[#38BDF8]/30">
              {project.subtitle}
            </span>
            <h3 className="text-base sm:text-lg font-black tracking-tight text-white leading-snug">
              {project.title}
            </h3>
          </div>
          <div className="p-2 rounded-xl bg-white/10 text-[#38BDF8] border border-white/15 shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 space-y-3">
          <p className="text-xs sm:text-sm text-[#14171F]/80 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t, idx) => (
              <span
                key={`${t}-${idx}`}
                className="px-2.5 py-0.5 rounded-md bg-[#F6F5F0] border border-[#14171F]/30 text-[11px] font-mono font-semibold text-[#14171F]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-[#14171F]/10 flex flex-wrap items-center justify-between gap-2.5 mt-auto">
        <a
          href={codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F6F5F0] text-[#14171F] text-xs font-bold neo-btn"
        >
          <Github className="w-3.5 h-3.5" /> Code
        </a>

        {project.hasDemo ? (
          <button
            type="button"
            onClick={() => onOpenDemo?.(project.hasDemo)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold neo-btn cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> Test Live Demo
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onInquire?.(project)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FDECE8] border-[#E85D3F] text-[#E85D3F] text-xs font-bold neo-btn cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Inquire Source
          </button>
        )}
      </div>
    </article>
  );
}
