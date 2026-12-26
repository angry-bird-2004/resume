import React from 'react';

export default function ProjectFilter({ activeCategory, onChange, projects = [] }) {
  const counts = {
    all: projects.length,
    react: projects.filter((p) => p.category.includes('react')).length,
    fullstack: projects.filter((p) => p.category.includes('fullstack')).length,
    utility: projects.filter((p) => p.category.includes('utility')).length,
  };

  const filters = [
    { id: 'all', label: `All Works (${counts.all})` },
    { id: 'react', label: `React.js (${counts.react})` },
    { id: 'fullstack', label: `Full-Stack / Django (${counts.fullstack})` },
    { id: 'utility', label: `Interactive Demos (${counts.utility})` },
  ];

  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex overflow-x-auto pb-2 mb-6 font-mono text-xs gap-2 no-scrollbar justify-start sm:justify-center"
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
            className={`px-4 py-2 whitespace-nowrap rounded-lg font-bold neo-btn shrink-0 cursor-pointer ${
              isActive
                ? 'bg-[#2563EB] text-white'
                : 'bg-white text-[#14171F] hover:bg-[#F6F5F0]'
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
