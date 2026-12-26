import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, Sun, Moon, FileText, Search } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function Header({
  activeSection,
  onSelectCategory,
  onOpenDemo,
  onOpenResume,
  onOpenCommandPalette,
}) {
  const { data, theme, toggleTheme } = usePortfolio();
  const { profile, sections, projects } = data;

  const [openProjects, setOpenProjects] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenProjects(false);
        setMobileOpen(false);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') {
        setOpenProjects(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const jumpTo = (id) => {
    setOpenProjects(false);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    sections.hero && { id: 'home', label: 'Home' },
    sections.about && { id: 'about', label: 'About' },
    sections.services && { id: 'services', label: 'Services' },
    sections.skills && { id: 'skills', label: 'Skills' },
    sections.projects && { id: 'projects', label: 'Projects', hasDropdown: true },
    sections.education && { id: 'education', label: 'Education' },
    sections.contact && { id: 'contact', label: 'Contact' },
  ].filter(Boolean);

  return (
    <header
      ref={navRef}
      className={`glass-header sticky top-0 z-40 transition-shadow duration-300 no-print ${
        scrolled ? 'glass-header-scrolled' : ''
      }`}
    >
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() =>
            sections.hero
              ? jumpTo('home')
              : window.scrollTo({ top: 0, behavior: 'smooth' })
          }
          className="flex items-center gap-2 shrink-0 cursor-pointer group"
        >
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #38bdf8)' }}
          >
            {(profile.brandMark || profile.displayName || 'S').charAt(0).toUpperCase()}
          </span>
          <span className="font-extrabold text-base sm:text-lg tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {profile.brandMark || 'Saif'}
            <span className="text-gradient">.</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            if (item.hasDropdown) {
              return (
                <div key={item.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={openProjects}
                    onClick={() => setOpenProjects((prev) => !prev)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isActive ? 'text-violet-400' : 'hover:text-violet-400'
                    }`}
                    style={{
                      color: isActive ? 'var(--accent-soft)' : 'var(--text-secondary)',
                      background: isActive ? 'var(--bg-pill)' : 'transparent',
                    }}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${openProjects ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openProjects && (
                    <div
                      className="absolute left-0 mt-2.5 w-60 rounded-2xl p-1.5 z-50 animate-fadeIn border shadow-2xl"
                      style={{
                        background: 'var(--bg-card-solid)',
                        borderColor: 'var(--border-accent)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory?.('all');
                          jumpTo('projects');
                        }}
                        className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-violet-500/10 cursor-pointer flex items-center justify-between"
                        style={{ color: 'var(--accent-soft)' }}
                      >
                        <span>All Projects</span>
                        <span className="font-mono text-[10px]">{projects.length}</span>
                      </button>
                      <div className="my-1 border-t" style={{ borderColor: 'var(--border-subtle)' }} />
                      {projects.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setOpenProjects(false);
                            if (p.hasDemo) {
                              onOpenDemo?.(p.hasDemo);
                            } else {
                              onSelectCategory?.('all');
                              jumpTo('projects');
                            }
                          }}
                          className="w-full text-left px-3.5 py-2 rounded-xl text-xs hover:bg-violet-500/10 cursor-pointer flex items-center justify-between gap-2"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span className="truncate">{p.navLabel || p.title}</span>
                          {p.hasDemo && (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-violet-500/15 text-violet-400 border border-violet-400/25 shrink-0">
                              DEMO
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer hover:bg-violet-500/10"
                style={{
                  color: isActive ? 'var(--accent-soft)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--bg-pill)' : 'transparent',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions: Quick Search (Ctrl+K) + Theme Toggle + Download CV */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick command palette"
            title="Quick Jump (Ctrl+K)"
            className="btn-secondary h-9 px-2.5 sm:px-3 rounded-xl flex items-center gap-2 cursor-pointer text-xs font-mono"
            style={{ color: 'var(--text-muted)' }}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden xl:inline text-[10px]">Ctrl+K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="btn-secondary w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-violet-600" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-primary text-xs font-bold cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Download CV
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="lg:hidden btn-secondary w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t px-4 py-4 space-y-1 animate-fadeIn"
          style={{
            background: 'var(--bg-card-solid)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-colors"
                style={{
                  color: isActive ? 'var(--accent-soft)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--bg-pill)' : 'transparent',
                }}
              >
                {item.label}
              </button>
            );
          })}
          {sections.estimator && (
            <button
              type="button"
              onClick={() => jumpTo('estimator')}
              className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              style={{
                color: activeSection === 'estimator' ? 'var(--accent-soft)' : 'var(--text-secondary)',
                background: activeSection === 'estimator' ? 'var(--bg-pill)' : 'transparent',
              }}
            >
              Cost Estimator
            </button>
          )}
          <div className="pt-3 mt-2 border-t flex gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume?.();
              }}
              className="flex-1 py-2.5 px-3 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> Download CV
            </button>
            {sections.contact && (
              <button
                type="button"
                onClick={() => jumpTo('contact')}
                className="flex-1 py-2.5 px-3 rounded-xl btn-secondary text-xs font-bold cursor-pointer"
              >
                Hire Me
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
