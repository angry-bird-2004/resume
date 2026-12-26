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
    <article className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between group h-full">
      <div>
        {/* Stylized Preview Thumbnail (clickable for Case Study quick view) */}
        <button
          type="button"
          onClick={() => onOpenProject?.(project)}
          aria-label={`View details for ${project.title}`}
          className={`w-full text-left relative h-40 sm:h-48 lg:h-52 p-4 sm:p-5 flex flex-col justify-between overflow-hidden bg-gradient-to-br ${previewBg} border-b cursor-pointer`}
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {/* Subtle decorative mini browser chrome */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[10px] font-mono font-semibold border border-white/15">
              {project.subtitle}
            </span>
          </div>

          {/* Decorative UI skeleton lines */}
          <div className="relative z-10 flex items-end justify-between gap-4">
            <div className="space-y-2 flex-1">
              <div className="flex gap-1.5 opacity-60">
                <span className="h-1.5 w-12 rounded-full bg-white/40" />
                <span className="h-1.5 w-7 rounded-full bg-violet-300/50" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug group-hover:text-violet-200 transition-colors">
                {project.title}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Icon className="w-6 h-6" />
            </div>
          </div>
        </button>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t, idx) => (
              <span
                key={`${t}-${idx}`}
                className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border"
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
        className="px-5 sm:px-6 py-4 border-t flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2">
          <a
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold"
          >
            <Github className="w-3.5 h-3.5" /> Code
          </a>
          <button
            type="button"
            onClick={() => onOpenProject?.(project)}
            className="btn-secondary inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Details
          </button>
        </div>

        {project.hasDemo ? (
          <button
            type="button"
            onClick={() => onOpenDemo?.(project.hasDemo)}
            className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> Live Demo
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onInquire?.(project)}
            className="btn-secondary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
            style={{ color: 'var(--accent-soft)', borderColor: 'var(--border-accent)' }}
          >
            Inquire Details <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </article>
  );
}
