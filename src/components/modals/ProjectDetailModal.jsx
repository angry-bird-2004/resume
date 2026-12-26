import React from 'react';
import { Github, Play, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import ModalWrapper from './ModalWrapper';
import { getIconComponent } from '../../utils/iconMap';
import { usePortfolio } from '../../context/PortfolioContext';

export default function ProjectDetailModal({ project, onClose, onOpenDemo, onInquire }) {
  const { data } = usePortfolio();
  if (!project) return null;

  const Icon = getIconComponent(project.iconName);
  const codeUrl = project.repoUrl || data.profile.githubUrl;
  const previewBg = project.previewTheme || 'from-violet-600/35 via-indigo-900/70 to-[#0f0e21]';

  return (
    <ModalWrapper onClose={onClose} maxWidth="max-w-xl">
      {/* Banner */}
      <div
        className={`-mx-4 -mt-4 sm:-mx-7 sm:-mt-7 p-5 sm:p-6 rounded-t-2xl sm:rounded-t-3xl bg-gradient-to-br ${previewBg} border-b flex items-end justify-between gap-4`}
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="space-y-2 pr-10">
          <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[10px] font-mono font-semibold border border-white/15">
            {project.subtitle}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            {project.title}
          </h3>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {/* Overview */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono uppercase tracking-wider font-bold" style={{ color: 'var(--accent-soft)' }}>
            Project Overview
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>
        </div>

        {/* Highlights */}
        <div
          className="p-4 rounded-2xl border space-y-2"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-[11px] font-mono uppercase tracking-wider font-bold flex items-center gap-1.5" style={{ color: 'var(--accent-soft)' }}>
            <Layers className="w-3.5 h-3.5" /> Architecture Highlights
          </p>
          <ul className="space-y-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Responsive layout crafted for mobile, tablet, and desktop screens</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Clean modular codebase ready for customization and deployment</span>
            </li>
            {project.hasDemo && (
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Includes an interactive browser simulator you can test right now</span>
              </li>
            )}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="space-y-2">
          <p className="text-[11px] font-mono uppercase tracking-wider font-bold" style={{ color: 'var(--text-muted)' }}>
            Technologies Used
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t, idx) => (
              <span
                key={`${t}-${idx}`}
                className="px-3 py-1 rounded-full text-xs font-mono font-medium border"
                style={{
                  background: 'var(--bg-pill)',
                  borderColor: 'var(--border-accent)',
                  color: 'var(--accent-soft)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        <a
          href={codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-4 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5"
        >
          <Github className="w-4 h-4" /> Source Code
        </a>
        {project.hasDemo ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenDemo?.(project.hasDemo);
            }}
            className="flex-1 py-2.5 px-4 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Play className="w-4 h-4" /> Launch Live Demo
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire?.(project);
            }}
            className="flex-1 py-2.5 px-4 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Request Details <ArrowUpRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </ModalWrapper>
  );
}
