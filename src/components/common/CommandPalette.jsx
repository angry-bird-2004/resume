import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Home,
  User,
  Sparkles,
  Code2,
  FolderGit2,
  Calculator,
  GraduationCap,
  Mail,
  FileText,
  Sun,
  Moon,
  Copy,
  MessageSquare,
  Lock,
  Play,
  ArrowRight,
  X,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function CommandPalette({
  open,
  onClose,
  onOpenResume,
  onOpenDemo,
  onOpenProject,
  onCopy,
  onOpenAdmin,
}) {
  const { data, theme, toggleTheme } = usePortfolio();
  const { profile, sections, projects } = data;
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [open]);

  const actions = useMemo(() => {
    const jump = (id) => () => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const list = [
      sections.hero && { id: 'nav-home', group: 'Navigate', label: 'Go to Home', icon: Home, run: jump('home') },
      sections.about && { id: 'nav-about', group: 'Navigate', label: 'Go to About Me', icon: User, run: jump('about') },
      sections.services && { id: 'nav-services', group: 'Navigate', label: 'Go to Services', icon: Sparkles, run: jump('services') },
      sections.skills && { id: 'nav-skills', group: 'Navigate', label: 'Go to Skills', icon: Code2, run: jump('skills') },
      sections.projects && { id: 'nav-projects', group: 'Navigate', label: 'Go to Projects', icon: FolderGit2, run: jump('projects') },
      sections.estimator && { id: 'nav-estimator', group: 'Navigate', label: 'Open Cost Estimator', icon: Calculator, run: jump('estimator') },
      sections.education && { id: 'nav-education', group: 'Navigate', label: 'Go to Journey & Education', icon: GraduationCap, run: jump('education') },
      sections.certificates && { id: 'nav-certificates', group: 'Navigate', label: 'Open Certificates Book', icon: Sparkles, run: jump('certificates') },
      sections.contact && { id: 'nav-contact', group: 'Navigate', label: 'Go to Contact', icon: Mail, run: jump('contact') },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'View & Download CV / Resume',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume?.();
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${profile.email})`,
        icon: Copy,
        run: () => {
          onClose();
          onCopy?.(profile.email, 'Email Address');
        },
      },
      {
        id: 'act-whatsapp',
        group: 'Quick Actions',
        label: 'Open WhatsApp Chat',
        icon: MessageSquare,
        run: () => {
          onClose();
          window.open(profile.whatsappUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-admin',
        group: 'Quick Actions',
        label: 'Open Admin CMS',
        icon: Lock,
        run: () => {
          onClose();
          onOpenAdmin?.();
        },
      },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: p.title,
        hint: p.hasDemo ? 'Live Demo' : p.subtitle,
        icon: p.hasDemo ? Play : FolderGit2,
        run: () => {
          onClose();
          if (p.hasDemo) {
            onOpenDemo?.(p.hasDemo);
          } else {
            onOpenProject?.(p);
          }
        },
      })),
    ].filter(Boolean);

    if (!query.trim()) return list;
    const q = query.trim().toLowerCase();
    return list.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint || '').toLowerCase().includes(q)
    );
  }, [onClose, onCopy, onOpenAdmin, onOpenDemo, onOpenProject, onOpenResume, profile, projects, query, sections, theme, toggleTheme]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (actions.length ? (i + 1) % actions.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (actions.length ? (i - 1 + actions.length) % actions.length : 0));
      } else if (e.key === 'Enter' && actions[selectedIdx]) {
        e.preventDefault();
        actions[selectedIdx].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, actions, selectedIdx, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center pt-[8vh] sm:pt-[12vh] px-3 sm:px-4"
    >
      <div
        className="w-full max-w-xl rounded-3xl border overflow-hidden animate-fadeIn shadow-2xl"
        style={{
          background: 'var(--bg-card-solid)',
          borderColor: 'var(--border-accent)',
          color: 'var(--text-primary)',
          boxShadow: '0 25px 70px -15px rgba(0,0,0,0.7), 0 0 40px -20px rgba(124,58,237,0.5)',
        }}
      >
        {/* Search Header */}
        <div
          className="flex items-center gap-3 px-5 py-4 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-soft)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, actions..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            className="p-1 rounded-lg opacity-60 hover:opacity-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2.5 space-y-1">
          {actions.length === 0 ? (
            <p className="text-center text-xs py-8 font-mono" style={{ color: 'var(--text-muted)' }}>
              No matching commands found.
            </p>
          ) : (
            actions.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.run}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs transition-colors cursor-pointer"
                  style={{
                    background: isSelected ? 'var(--bg-pill)' : 'transparent',
                    color: isSelected ? 'var(--accent-soft)' : 'var(--text-secondary)',
                  }}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="font-semibold truncate">{item.label}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    <span>{item.hint || item.group}</span>
                    {isSelected && <ArrowRight className="w-3 h-3" style={{ color: 'var(--accent-soft)' }} />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div
          className="px-5 py-2.5 border-t flex items-center justify-between text-[10px] font-mono"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <span>↑↓ Navigate · Enter Select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
