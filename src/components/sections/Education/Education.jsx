import React from 'react';
import { GraduationCap } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionHeader from '../../common/SectionHeader';

export default function Education() {
  const { data } = usePortfolio();
  const { education } = data;

  return (
    <section id="education" className="py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          compact
          align="center"
          tag="Background"
          title="Education & Qualifications"
          subtitle="Academic foundation in computer science and software engineering."
        />

        <div className="space-y-4">
          {education.map((item, idx) => (
            <div
              key={`${item.degree}-${idx}`}
              className="bg-white neo-box neo-card-hover rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`p-2.5 rounded-xl border-[1.5px] shrink-0 ${
                    item.accent === 'coral'
                      ? 'bg-[#FDECE8] text-[#E85D3F] border-[#E85D3F]/40'
                      : 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/40'
                  }`}
                >
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold border ${
                      item.accent === 'coral'
                        ? 'bg-[#FDECE8] text-[#E85D3F] border-[#E85D3F]/30'
                        : 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/30'
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-[#14171F] leading-snug">
                    {item.degree}
                  </h3>
                  <p className="text-[#14171F]/70 text-xs sm:text-sm">{item.institution}</p>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-bold border shrink-0 ${
                  item.statusStyle || 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/40'
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
