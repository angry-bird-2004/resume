import React from 'react';
import { Home, Layers, Code2, LayoutGrid, MessageSquare } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

const BAR_ITEMS = [
  { id: 'home', sectionKey: 'hero', label: 'Home', icon: Home },
  { id: 'services', sectionKey: 'services', label: 'Services', icon: Layers },
  { id: 'skills', sectionKey: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', sectionKey: 'projects', label: 'Projects', icon: LayoutGrid },
];

export default function MobileBottomBar({ activeSection }) {
  const { data } = usePortfolio();
  const { profile, sections } = data;

  const visibleItems = BAR_ITEMS.filter((item) => sections[item.sectionKey]);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden px-1.5 sm:px-3 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] border-t glass-header no-print overflow-x-clip"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-[540px] mx-auto flex items-center justify-around gap-1 min-w-0">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => jumpTo(item.id)}
              className="flex-1 min-w-0 flex flex-col items-center justify-center min-h-[46px] rounded-xl border transition-all cursor-pointer px-1"
              style={{
                color: isActive ? 'var(--accent-soft)' : 'var(--text-muted)',
                background: isActive ? 'var(--bg-pill)' : 'transparent',
                borderColor: isActive ? 'var(--border-accent)' : 'transparent',
              }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[9.5px] sm:text-[10px] font-semibold mt-0.5 truncate max-w-full leading-tight">
                {item.label}
              </span>
            </button>
          );
        })}

        {profile.whatsappUrl && (
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex-1 min-w-0 flex flex-col items-center justify-center min-h-[46px] rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-400/25 font-bold px-1 transition-colors hover:bg-emerald-500/25"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span className="text-[9.5px] sm:text-[10px] font-semibold mt-0.5 truncate max-w-full leading-tight">
              Chat
            </span>
          </a>
        )}
      </div>
    </nav>
  );
}