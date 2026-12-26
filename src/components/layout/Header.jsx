import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, FileText } from 'lucide-react';
import saifImage from '../../assets/saif.jpg';
import { usePortfolio } from '../../context/PortfolioContext';

const formatTitle = (title) =>
  title.replace(/\b\w+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());

export default function Header({
  activeSection,
  onSelectCategory,
  onOpenDemo,
  onOpenResume,
}) {
  const { data } = usePortfolio();
  const { profile, sections, skills, projects } = data;

  const [openMenu, setOpenMenu] = useState(null); // 'skills' | 'projects' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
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
    setOpenMenu(null);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinkClass = (id) =>
    `transition-colors cursor-pointer ${
      activeSection === id
        ? 'text-[#2563EB] underline decoration-2 underline-offset-4'
        : 'text-[#14171F] hover:text-[#2563EB]'
    }`;

  const mobileItems = [
    sections.hero && { id: 'about', label: 'Overview' },
    sections.skills && { id: 'skills', label: 'Skills' },
    sections.projects && { id: 'projects', label: 'Projects' },
    sections.estimator && { id: 'estimator', label: 'Cost Calculator' },
    sections.education && { id: 'education', label: 'Education' },
    sections.contact && { id: 'contact', label: 'Contact' },
  ].filter(Boolean);

  return (
    <header ref={navRef} className="sticky top-0 z-40 pt-3 px-4 sm:px-6 lg:px-8 no-print">
      <div className="max-w-7xl mx-auto bg-white neo-box rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => (sections.hero ? jumpTo('about') : window.scrollTo({ top: 0, behavior: 'smooth' }))}
          className="flex items-center gap-3 shrink-0 text-left cursor-pointer"
        >
          <img
            src={saifImage}
            alt={profile.displayName || profile.name}
            className="w-10 h-10 rounded-lg object-cover object-[center_25%] border-2 border-[#14171F]"
          />
          <div className="leading-tight">
            <div className="font-extrabold text-sm text-[#14171F] tracking-tight">
              {profile.name}
            </div>
            <div className="text-[10px] font-mono text-[#14171F]/65">
              {profile.shortRole}
            </div>
          </div>
        </button>

        {/* Desktop Nav + Dropdowns */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold">
          {sections.hero && (
            <button type="button" onClick={() => jumpTo('about')} className={navLinkClass('about')}>
              Overview
            </button>
          )}

          {/* Skills Dropdown */}
          {sections.skills && (
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'skills'}
                onClick={() => setOpenMenu(openMenu === 'skills' ? null : 'skills')}
                className={`inline-flex items-center gap-1 ${navLinkClass('skills')}`}
              >
                Skills{' '}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${openMenu === 'skills' ? 'rotate-180' : ''}`}
                />
              </button>
              {openMenu === 'skills' && (
                <div className="absolute left-0 mt-3 w-52 bg-white neo-box rounded-xl py-1.5 z-50 animate-fadeIn">
                  {skills.map((cat) => (
                    <button
                      key={cat.title}
                      type="button"
                      onClick={() => jumpTo('skills')}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-[#F6F5F0] font-medium cursor-pointer flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{formatTitle(cat.title)}</span>
                      <span className="text-[10px] font-mono text-[#14171F]/50">
                        {cat.skills.length}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Projects Dropdown */}
          {sections.projects && (
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'projects'}
                onClick={() => setOpenMenu(openMenu === 'projects' ? null : 'projects')}
                className={`inline-flex items-center gap-1 ${navLinkClass('projects')}`}
              >
                Projects{' '}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${openMenu === 'projects' ? 'rotate-180' : ''}`}
                />
              </button>
              {openMenu === 'projects' && (
                <div className="absolute left-0 mt-3 w-60 bg-white neo-box rounded-xl py-1.5 z-50 animate-fadeIn">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory?.('all');
                      jumpTo('projects');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-[#2563EB] hover:bg-[#F6F5F0] cursor-pointer"
                  >
                    All Works ({projects.length})
                  </button>
                  {projects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        if (p.hasDemo) {
                          onOpenDemo?.(p.hasDemo);
                        } else {
                          onSelectCategory?.('all');
                          jumpTo('projects');
                        }
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-[#F6F5F0] cursor-pointer flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{p.navLabel || p.title}</span>
                      {p.hasDemo && (
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#DBEAFE] text-[#1D4ED8] shrink-0">
                          DEMO
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {sections.estimator && (
            <button
              type="button"
              onClick={() => jumpTo('estimator')}
              className={navLinkClass('estimator')}
            >
              Cost Calculator
            </button>
          )}
          {sections.education && (
            <button
              type="button"
              onClick={() => jumpTo('education')}
              className={navLinkClass('education')}
            >
              Education
            </button>
          )}
          {sections.contact && (
            <button
              type="button"
              onClick={() => jumpTo('contact')}
              className={navLinkClass('contact')}
            >
              Contact
            </button>
          )}
        </nav>

        {/* Right Status + Hire Me */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDECE8] border border-[#E85D3F]/40 text-[#E85D3F] text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E85D3F] animate-pulse" />
            AVAILABLE FOR HIRE
          </span>
          {sections.contact && (
            <button
              type="button"
              onClick={() => jumpTo('contact')}
              className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold neo-btn cursor-pointer"
            >
              HIRE ME
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg border-[1.5px] border-[#14171F] bg-white hover:bg-[#F6F5F0] cursor-pointer"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-white neo-box rounded-2xl p-4 space-y-1.5 text-sm font-semibold animate-fadeIn">
          {mobileItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                activeSection === item.id
                  ? 'bg-[#DBEAFE] text-[#1D4ED8] font-bold'
                  : 'hover:bg-[#F6F5F0] text-[#14171F]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-[#14171F]/10 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume?.();
              }}
              className="flex-1 py-2.5 px-3 rounded-lg bg-white text-[#14171F] text-xs font-bold neo-btn inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> Resume
            </button>
            {sections.contact && (
              <button
                type="button"
                onClick={() => jumpTo('contact')}
                className="flex-1 py-2.5 px-3 rounded-lg bg-[#2563EB] text-white text-xs font-bold neo-btn cursor-pointer"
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
