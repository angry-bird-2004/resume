import React from 'react';
import { getIconComponent } from '../../../utils/iconMap';

const COLOR_STYLES = {
  blue: {
    iconBox: 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/40',
    text: 'text-[#1D4ED8]',
    bar: 'bg-[#2563EB]',
  },
  coral: {
    iconBox: 'bg-[#FDECE8] text-[#E85D3F] border-[#E85D3F]/40',
    text: 'text-[#E85D3F]',
    bar: 'bg-[#E85D3F]',
  },
  emerald: {
    iconBox: 'bg-[#D1FAE5] text-[#047857] border-[#10B981]/40',
    text: 'text-[#047857]',
    bar: 'bg-[#10B981]',
  },
};

export default function SkillCard({ category }) {
  const { title, subtitle, iconName, color, barColor, skills = [] } = category;
  const Icon = getIconComponent(iconName);
  const styles = COLOR_STYLES[color] || COLOR_STYLES.blue;
  const resolvedBar = barColor || styles.bar;

  return (
    <div className="bg-white neo-box neo-card-hover rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl border-[1.5px] ${styles.iconBox} shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-xs sm:text-sm font-black tracking-wide text-[#14171F] truncate">
            {title}
          </h3>
          {subtitle && (
            <p className="text-[11px] font-mono text-[#14171F]/60 truncate">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {skills.map((skill, idx) => (
          <div key={`${skill.name}-${idx}`} className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-[#14171F]">
              <span className="font-medium truncate pr-2">{skill.name}</span>
              <span className={`font-bold shrink-0 ${styles.text}`}>{skill.level}%</span>
            </div>
            <div className="h-2.5 bg-[#F6F5F0] rounded-full overflow-hidden border-[1.5px] border-[#14171F]/80">
              <div
                className={`h-full transition-all duration-300 ${resolvedBar}`}
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
        {skills.length === 0 && (
          <p className="text-[11px] font-mono text-[#14171F]/45">No skills added yet.</p>
        )}
      </div>
    </div>
  );
}
