import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

const DOT_ITEMS = [
  { key: 'hero', id: 'home', label: 'Intro' },
  { key: 'about', id: 'about', label: 'About' },
  { key: 'services', id: 'services', label: 'Services' },
  { key: 'skills', id: 'skills', label: 'Skills' },
  { key: 'projects', id: 'projects', label: 'Projects' },
  { key: 'estimator', id: 'estimator', label: 'Quote' },
  { key: 'education', id: 'education', label: 'Journey' },
  { key: 'certificates', id: 'certificates', label: 'Certificates' },
  { key: 'contact', id: 'contact', label: 'Contact' },
];

export default function SectionDots({ activeSection }) {
  const { data } = usePortfolio();
  const visible = DOT_ITEMS.filter((item) => data.sections[item.key]);

  if (visible.length < 2) return null;

  return (
    <nav
      aria-label="Section quick navigation"
      className="hidden lg:grid fixed right-4 top-1/2 -translate-y-1/2 z-30 gap-1 no-print"
    >
      {visible.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative w-7 h-7 flex items-center justify-center cursor-pointer"
          >
            {/* Hover tooltip */}
            <span
              className="pointer-events-none absolute right-8 px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 border shadow-lg"
              style={{
                background: 'var(--bg-card-solid)',
                borderColor: 'var(--border-accent)',
                color: 'var(--text-primary)',
              }}
            >
              {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-250 ${
                isActive ? 'w-3 h-3 bg-rose-500' : 'w-2 h-2 bg-slate-400/50 group-hover:bg-rose-400'
              }`}
              style={
                isActive
                  ? { boxShadow: '0 0 12px rgba(216, 24, 47, 0.95)' }
                  : undefined
              }
            />
          </button>
        );
      })}
    </nav>
  );
}
