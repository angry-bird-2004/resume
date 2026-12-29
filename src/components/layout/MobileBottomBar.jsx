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
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] border-t glass-header no-print"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="flex items-center justify-around gap-1">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className="flex-1 min-w-0 flex flex-col items-center justify-center min-h-[46px] rounded-xl transition-colors cursor-pointer px-1"
              style={{
                color: isActive ? 'var(--accent-soft)' : 'var(--text-muted)',
                background: isActive ? 'var(--bg-pill)' : 'transparent',
              }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[10px] font-semibold mt-0.5 truncate max-w-full">{item.label}</span>
            </button>
          );
        })}

        <a
          href={profile.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 flex flex-col items-center justify-center min-h-[46px] rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-400/25 font-bold px-1"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span className="text-[10px] font-semibold mt-0.5 truncate max-w-full">Chat</span>
        </a>
      </div>
    </nav>
  );
}
