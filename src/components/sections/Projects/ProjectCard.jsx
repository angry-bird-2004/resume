import React from 'react';
import { Github, Play, ArrowUpRight } from 'lucide-react';
import { getIconComponent } from '../../../utils/iconMap';
import { usePortfolio } from '../../../context/PortfolioContext';

export default function ProjectCard({ project, onOpenDemo, onInquire, onOpenProject }) {
  const { data } = usePortfolio();
  const Icon = getIconComponent(project.iconName);
  const codeUrl = project.repoUrl || data.profile.githubUrl;
  const previewBg = project.previewTheme || 'from-violet-600/35 via-indigo-900/70 to-[#0f0e21]';

  return (
    <article className="glass-card glass-card-hover rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between group h-full min-w-0">
      <div className="min-w-0">
        {/* Stylized Preview Thumbnail */}
        <button
          type="button"
          onClick={() => onOpenProject?.(project)}
          aria-label={`View details for ${project.title}`}
          className={`w-full text-left relative h-32 min-[380px]:h-36 sm:h-48 lg:h-52 p-3 sm:p-5 flex flex-col justify-between overflow-hidden bg-gradient-to-br ${previewBg} border-b cursor-pointer`}
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {/* Mini browser chrome */}
          <div className="flex items-center justify-between gap-2 z-10 min-w-0">
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-300/80" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-mono font-semibold border border-white/15 truncate max-w-[72%]">
              {project.subtitle}
            </span>
          </div>

          {/* Title & Icon */}
          <div className="relative z-10 flex items-end justify-between gap-2 sm:gap-4 min-w-0">
            <div className="space-y-1 sm:space-y-2 flex-1 min-w-0">
              <div className="flex gap-1.5 opacity-60">
                <span className="h-1 sm:h-1.5 w-8 sm:w-12 rounded-full bg-white/40" />
                <span className="h-1 sm:h-1.5 w-5 sm:w-7 rounded-full bg-violet-300/50" />
              </div>
              <h3 className="text-[15px] min-[380px]:text-base sm:text-xl font-extrabold text-white tracking-tight leading-snug line-clamp-2 break-words group-hover:text-violet-200 transition-colors">
                {project.title}
              </h3>
            </div>
            <div className="w-9 h-9 min-[380px]:w-10 min-[380px]:h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Icon className="w-4 h-4 min-[380px]:w-5 min-[380px]:h-5 sm:w-6 sm:h-6" />
            </div>
          </div>
        </button>

        {/* Body */}
        <div className="p-3 min-[380px]:p-3.5 sm:p-6 space-y-2.5 sm:space-y-4 min-w-0">
          <p
            className="text-[11px] sm:text-sm leading-relaxed break-words"
            style={{ color: 'var(--text-secondary)' }}
          >
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1 sm:gap-1.5">
            {project.tech.map((t, idx) => (
              <span
                key={`${t}-${idx}`}
                className="px-1.5 min-[380px]:px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[9.5px] min-[380px]:text-[10px] sm:text-[11px] font-mono font-medium border break-words"
                style={{
                  background: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-soft)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div
        className="px-3 min-[380px]:px-3.5 sm:px-6 py-2.5 sm:py-4 border-t flex flex-col min-[420px]:flex-row min-[420px]:flex-wrap items-stretch min-[420px]:items-center justify-between gap-2"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="grid grid-cols-2 min-[420px]:flex items-center gap-1.5 sm:gap-2">
          <a
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-semibold"
          >
            <Github className="w-3.5 h-3.5 shrink-0" /> Code
          </a>
          <button
            type="button"
            onClick={() => onOpenProject?.(project)}
            className="btn-secondary inline-flex items-center justify-center gap-1 min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-semibold cursor-pointer"
          >
            Details
          </button>
        </div>

        {project.hasDemo ? (
          <button
            type="button"
            onClick={() => onOpenDemo?.(project.hasDemo)}
            className="btn-primary inline-flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-[40px] px-4 py-2 rounded-xl text-[11px] sm:text-xs font-bold cursor-pointer w-full min-[420px]:w-auto"
          >
            <Play className="w-3.5 h-3.5 shrink-0" /> Live Demo
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onInquire?.(project)}
            className="btn-secondary inline-flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-[40px] px-4 py-2 rounded-xl text-[11px] sm:text-xs font-bold cursor-pointer w-full min-[420px]:w-auto"
            style={{ color: 'var(--accent-soft)', borderColor: 'var(--border-accent)' }}
          >
            <span>Inquire Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        )}
      </div>
    </article>
  );
}