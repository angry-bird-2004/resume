import React from 'react';
import { FileText, Copy, Printer, Download, ExternalLink } from 'lucide-react';
import defaultResumePdf from '../../assets/saif_Resume.pdf';
import { usePortfolio } from '../../context/PortfolioContext';
import ModalWrapper from './ModalWrapper';

export default function ResumeModal({ onClose, onCopy }) {
  const { data } = usePortfolio();
  const { profile, education, certificates = [], skills, projects, services } = data;
  const resumeHref = profile.resumeUrl?.trim() || defaultResumePdf;
  const resumeFilename = `${(profile.displayName || profile.name || 'Resume').replace(/\s+/g, '_')}_Resume.pdf`;

  return (
    <ModalWrapper onClose={onClose} maxWidth="max-w-2xl">
      <div className="pr-10 space-y-1 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-violet-400 shrink-0" />
          <h3 className="text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            {profile.name} — CV &amp; Resume
          </h3>
        </div>
        <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          {profile.cardRole} · {profile.fullLocation} · {profile.email} · {profile.phoneDisplay}
        </p>
      </div>

      <div className="space-y-3 text-xs">
        <div
          className="p-4 rounded-2xl border space-y-1.5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="font-bold uppercase tracking-wider text-[11px]" style={{ color: 'var(--accent-soft)' }}>
            Profile Summary
          </p>
          <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {profile.aboutLong || profile.profileSummary}
          </p>
        </div>

        <div
          className="p-4 rounded-2xl border space-y-2"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="font-bold uppercase tracking-wider text-[11px]" style={{ color: 'var(--accent-soft)' }}>
            Core Skills
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" style={{ color: 'var(--text-secondary)' }}>
            {skills.map((cat) => (
              <div key={cat.title}>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {cat.title}:{' '}
                </span>
                <span>{cat.skills.map((s) => s.name).join(', ')}</span>
              </div>
            ))}
          </div>
        </div>

        {services.length > 0 && (
          <div
            className="p-4 rounded-2xl border space-y-1.5"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <p className="font-bold uppercase tracking-wider text-[11px]" style={{ color: 'var(--accent-soft)' }}>
              Services Offered
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              {services.map((s) => s.title).join(' · ')}
            </p>
          </div>
        )}

        <div
          className="p-4 rounded-2xl border space-y-2"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="font-bold uppercase tracking-wider text-[11px]" style={{ color: 'var(--accent-soft)' }}>
            Featured Projects
          </p>
          <div className="space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
            {projects.map((p) => (
              <div key={p.id} className="leading-snug">
                <strong style={{ color: 'var(--text-primary)' }}>{p.title}</strong>{' '}
                <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  ({p.subtitle})
                </span>{' '}
                — {p.tech.join(', ')}
              </div>
            ))}
          </div>
        </div>

        <div
          className="p-4 rounded-2xl border space-y-1.5"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="font-bold uppercase tracking-wider text-[11px]" style={{ color: 'var(--accent-soft)' }}>
            Education
          </p>
          {education.map((edu, idx) => (
            <p key={`${edu.degree}-${idx}`} className="leading-snug" style={{ color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--accent-soft)' }}>{edu.period}</strong> —{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{edu.degree}</strong>, {edu.institution}{' '}
              <span style={{ color: 'var(--text-muted)' }}>({edu.status})</span>
            </p>
          ))}
        </div>

        {certificates.length > 0 && (
          <div
            className="p-4 rounded-2xl border space-y-1.5"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <p className="font-bold uppercase tracking-wider text-[11px]" style={{ color: 'var(--accent-soft)' }}>
              Certifications
            </p>
            <div className="space-y-1" style={{ color: 'var(--text-secondary)' }}>
              {certificates.map((cert, idx) => (
                <p key={cert.id || idx} className="leading-snug">
                  <strong style={{ color: 'var(--accent-soft)' }}>{cert.year}</strong> —{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>{cert.title}</strong>
                  {cert.issuer ? `, ${cert.issuer}` : ''}
                </p>
              ))}
            </div>
          </div>
        )}

        <div
          className="p-4 rounded-2xl border space-y-1"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
        >
          <p className="font-bold uppercase tracking-wider text-[11px]" style={{ color: 'var(--accent-soft)' }}>
            Languages &amp; Location
          </p>
          <p>{profile.languages}</p>
          <p>Location: {profile.fullLocation}</p>
        </div>
      </div>

      <div className="no-print flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
        <a
          href={resumeHref}
          download={resumeFilename}
          className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" /> Download PDF
        </a>
        <a
          href={resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[120px] py-2.5 px-4 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" /> Open PDF
        </a>
        <button
          type="button"
          onClick={() => onCopy?.(profile.email, 'Resume Contact Email')}
          className="flex-1 min-w-[120px] py-2.5 px-4 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" /> Copy Email
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex-1 min-w-[120px] py-2.5 px-4 rounded-xl btn-secondary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" /> Print Summary
        </button>
      </div>
    </ModalWrapper>
  );
}
