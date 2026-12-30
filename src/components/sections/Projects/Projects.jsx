import React from 'react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';
import ProjectFilter from './ProjectFilter';
import ProjectCard from './ProjectCard';

export default function Projects({
  activeCategory = 'all',
  onSelectCategory,
  onOpenDemo,
  onInquireProject,
  onOpenProject,
}) {
  const { data } = usePortfolio();
  const { projects } = data;

  const visible = projects.filter((p) =>
    activeCategory === 'all' ? true : p.category.includes(activeCategory)
  );

  return (
    <section id="projects" className="py-10 sm:py-20 overflow-x-clip">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-2.5 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Portfolio"
          title="Featured Projects"
          subtitle="Filter by stack, inspect full case studies, or launch interactive React demos."
        />

        <ScrollReveal variant="fade-up" delay={50}>
          <ProjectFilter
            activeCategory={activeCategory}
            onChange={(cat) => onSelectCategory?.(cat)}
            projects={projects}
          />
        </ScrollReveal>

        {visible.length === 0 ? (
          <ScrollReveal variant="scale">
            <div className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-10 text-center space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                No projects found in this category yet.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory?.('all')}
                className="min-h-[42px] px-4 sm:px-5 py-2 rounded-xl btn-primary text-xs font-bold cursor-pointer w-full min-[360px]:w-auto"
              >
                Show All Projects
              </button>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-6">
            {visible.map((project, idx) => (
              <ScrollReveal key={project.id} variant="fade-up" delay={idx * 85} className="h-full min-w-0">
                <ProjectCard
                  project={project}
                  onOpenDemo={onOpenDemo}
                  onInquire={onInquireProject}
                  onOpenProject={onOpenProject}
                />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}