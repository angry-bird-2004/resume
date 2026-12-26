import React from 'react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ProjectFilter from './ProjectFilter';
import ProjectCard from './ProjectCard';

export default function Projects({
  activeCategory = 'all',
  onSelectCategory,
  onOpenDemo,
  onInquireProject,
}) {
  const { data } = usePortfolio();
  const { projects } = data;

  const visible = projects.filter((p) =>
    activeCategory === 'all' ? true : p.category.includes(activeCategory)
  );

  return (
    <section id="projects" className="py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          compact
          align="center"
          tag="Selected Works"
          title="Featured Projects & Demos"
          subtitle="Filter by stack or launch interactive React simulations directly in the browser."
        />

        <ProjectFilter
          activeCategory={activeCategory}
          onChange={(cat) => onSelectCategory?.(cat)}
          projects={projects}
        />

        {visible.length === 0 ? (
          <div className="bg-white neo-box rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-bold text-[#14171F]">
              No projects found in this category yet.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory?.('all')}
              className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-bold neo-btn cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenDemo={onOpenDemo}
                onInquire={onInquireProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
