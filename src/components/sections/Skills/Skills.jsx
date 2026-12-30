import React from 'react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';
import SkillWheel from './SkillWheel';
import SkillCard from './SkillCard';

export default function Skills() {
  const { data } = usePortfolio();
  const { skills } = data;

  return (
    <section id="skills" className="py-9 sm:py-20 overflow-x-clip">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-2.5 min-[380px]:px-3 sm:px-6 lg:px-8">
        <SectionHeader
          tag="My Skills"
          title="Technical Expertise"
          subtitle="Spin or tap the orbital wheel, or explore full proficiency bars across every stack."
        />

        <ScrollReveal variant="scale" duration={700}>
          <SkillWheel />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 min-[380px]:gap-3.5 sm:gap-5">
          {skills.map((cat, idx) => (
            <ScrollReveal key={cat.title} variant="fade-up" delay={idx * 75} className="h-full min-w-0">
              <SkillCard category={cat} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}