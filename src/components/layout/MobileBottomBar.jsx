import React from 'react';
import { User, Code, Layout, Calculator, MessageSquare } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

const BAR_ITEMS = [
  { id: 'about', sectionKey: 'hero', label: 'About', icon: User },
  { id: 'skills', sectionKey: 'skills', label: 'Skills', icon: Code },
  { id: 'projects', sectionKey: 'projects', label: 'Projects', icon: Layout },
  { id: 'estimator', sectionKey: 'estimator', label: 'Quote', icon: Calculator },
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
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t-2 border-[#14171F] py-1.5 px-2 flex items-center justify-around shadow-[0_-4px_0px_rgba(20,23,31,0.08)] no-print"
    >
      {visibleItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => jumpTo(item.id)}
            className={`flex flex-col items-center justify-center min-w-[54px] min-h-[46px] rounded-xl transition-colors cursor-pointer ${
              isActive
                ? 'bg-[#DBEAFE] text-[#1D4ED8] border border-[#2563EB]/40 font-bold'
                : 'text-[#14171F]/70 hover:text-[#14171F]'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[10px] font-semibold mt-0.5">{item.label}</span>
          </button>
        );
      })}

      <a
        href={profile.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center min-w-[54px] min-h-[46px] rounded-xl bg-[#D1FAE5] text-[#047857] border border-[#10B981]/40 font-bold"
      >
        <MessageSquare className="w-4 h-4" />
        <span className="text-[10px] font-semibold mt-0.5">WhatsApp</span>
      </a>
    </nav>
  );
}
