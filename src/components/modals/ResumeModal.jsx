import React from 'react';
import { FileText, Copy, Printer, Mail } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import ModalWrapper from './ModalWrapper';

export default function ResumeModal({ onClose, onCopy }) {
  const { data } = usePortfolio();
  const { profile, education, skills, projects } = data;

  return (
    <ModalWrapper
      onClose={onClose}
      maxWidth="max-w-2xl"
      accentShadow="shadow-[6px_6px_0px_#14171F]"
    >
      <div className="pr-10 space-y-1 border-b-2 border-[#14171F] pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#2563EB] shrink-0" />
          <h3 className="text-lg sm:text-xl font-black text-[#14171F]">
            {profile.name} — Resume Summary
          </h3>
        </div>
        <p className="text-xs font-mono text-[#14171F]/70">
          {profile.cardRole} · {profile.fullLocation} · {profile.email} · {profile.phoneDisplay}
        </p>
      </div>

      <div className="space-y-3 text-xs text-[#14171F]">
        <div className="p-3.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] space-y-1">
          <p className="font-black text-xs uppercase tracking-wider text-[#2563EB]">
            Profile Summary
          </p>
          <p className="text-[#14171F]/80 leading-relaxed">{profile.profileSummary}</p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] space-y-2">
          <p className="font-black text-xs uppercase tracking-wider text-[#2563EB]">
            Core Skills
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {skills.map((cat) => (
              <div key={cat.title}>
                <span className="font-bold">{cat.title}: </span>
                <span className="text-[#14171F]/75">
                  {cat.skills.map((s) => s.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] space-y-2">
          <p className="font-black text-xs uppercase tracking-wider text-[#2563EB]">
            Featured Projects
          </p>
          <div className="space-y-1.5">
            {projects.map((p) => (
              <div key={p.id} className="leading-snug">
                <span className="font-bold">{p.title}</span>{' '}
                <span className="font-mono text-[10px] text-[#14171F]/60">({p.subtitle})</span>
                <span className="text-[#14171F]/75"> — {p.tech.join(', ')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] space-y-1.5">
          <p className="font-black text-xs uppercase tracking-wider text-[#2563EB]">
            Education
          </p>
          {education.map((edu, idx) => (
            <p key={`${edu.degree}-${idx}`} className="leading-snug">
              <strong className={edu.accent === 'coral' ? 'text-[#E85D3F]' : 'text-[#1D4ED8]'}>
                {edu.period}
              </strong>{' '}
              — <strong>{edu.degree}</strong>, {edu.institution}{' '}
              <span className="text-[#14171F]/60">({edu.status})</span>
            </p>
          ))}
        </div>

        <div className="p-3.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] space-y-1">
          <p className="font-black text-xs uppercase tracking-wider text-[#2563EB]">
            Languages &amp; Location
          </p>
          <p>{profile.languages}</p>
          <p className="text-[#14171F]/75">Location: {profile.fullLocation}</p>
        </div>
      </div>

      <div className="no-print flex flex-col sm:flex-row gap-2 pt-1">
        <button
          type="button"
          onClick={() => onCopy?.(profile.email, 'Resume Contact Email')}
          className="flex-1 py-2.5 px-3 rounded-lg bg-white text-[#14171F] text-xs font-bold neo-btn inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" /> Copy Email
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex-1 py-2.5 px-3 rounded-lg bg-[#14171F] text-white text-xs font-bold neo-btn inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" /> Print / Save PDF
        </button>
        <a
          href={`mailto:${profile.email}?subject=Requesting%20PDF%20Resume`}
          className="flex-1 py-2.5 px-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold neo-btn inline-flex items-center justify-center gap-1.5"
        >
          <Mail className="w-3.5 h-3.5" /> Request PDF
        </a>
      </div>
    </ModalWrapper>
  );
}
