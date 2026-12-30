import React from 'react';

export default function ProjectFilter({ activeCategory, onChange, projects = [] }) {
  const counts = {
    all: projects.length,
    react: projects.filter((p) => p.category.includes('react')).length,
    fullstack: projects.filter((p) => p.category.includes('fullstack')).length,
    utility: projects.filter((p) => p.category.includes('utility')).length,
  };

  const filters = [
    { id: 'all', label: `All (${counts.all})`, short: `All (${counts.all})` },
    { id: 'react', label: `React.js (${counts.react})`, short: `React (${counts.react})` },
    { id: 'fullstack', label: `Full-Stack (${counts.fullstack})`, short: `Full-Stack (${counts.fullstack})` },
    { id: 'utility', label: `Demos (${counts.utility})`, short: `Demos (${counts.utility})` },
  ];

  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex overflow-x-auto snap-x snap-mandatory pb-2 mb-4 sm:mb-8 gap-1.5 sm:gap-2 no-scrollbar justify-start sm:justify-center -mx-1 px-1"
    >
      {filters.map((filter) => {
        const isActive = activeCategory === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter.id)}
            className={`min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-4 py-1.5 whitespace-nowrap rounded-full text-[10.5px] sm:text-xs font-semibold shrink-0 snap-start cursor-pointer transition-all ${
              isActive ? 'btn-primary' : 'btn-secondary'
            }`}
          >
            <span className="sm:hidden">{filter.short}</span>
            <span className="hidden sm:inline">{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}