import React from 'react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';
import SkillCard from './SkillCard';

export default function Skills() {
  const { data } = usePortfolio();
  const { skills } = data;

  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="My Skills"
          title="Technical Expertise"
          subtitle="Core technologies I use to ship fast, responsive, and maintainable web applications."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((cat, idx) => (
            <ScrollReveal key={cat.title} variant="fade-up" delay={idx * 75} className="h-full">
              <SkillCard category={cat} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
