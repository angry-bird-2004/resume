import React, { useState } from 'react';
import { Calculator, MessageSquare, Mail } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import ScrollReveal from '../../common/ScrollReveal';

const TYPES = [
  { id: 'frontend', label: 'Frontend App', base: 150 },
  { id: 'fullstack', label: 'Full-Stack', base: 300 },
  { id: 'landing', label: 'Landing Page', base: 110 },
  { id: 'bugfix', label: 'Bug Fix', base: 80 },
];

const PAGE_OPTIONS = [
  { value: '1', label: '1 Page' },
  { value: '3', label: '3 - 5 Pages' },
  { value: '8', label: '6 - 10 Pages' },
];

export default function CostEstimator({ onAttachQuote, onNotify }) {
  const { data } = usePortfolio();
  const { profile, sections } = data;

  const [type, setType] = useState('frontend');
  const [pages, setPages] = useState('3');
  const [urgency, setUrgency] = useState('standard');

  const selectedType = TYPES.find((t) => t.id === type) || TYPES[0];
  const selectedPageLabel = PAGE_OPTIONS.find((p) => p.value === pages)?.label || `${pages} Pages`;
  const pageCount = parseInt(pages, 10) || 1;
  let total = selectedType.base + pageCount * 25;
  if (urgency === 'fast') total *= 1.2;
  const min = Math.round(total);
  const max = Math.round(total * 1.3);

  const summaryLines = [
    `Project Type: ${selectedType.label}`,
    `Scope: ${selectedPageLabel}`,
    `Timeline: ${urgency === 'fast' ? 'Fast Track (+20%)' : 'Standard Timeline'}`,
    `Estimated Budget: $${min} - $${max}`,
  ];

  const sendWhatsApp = () => {
    const msg = `Hi ${profile.displayName || 'Saif'}, I calculated a quote on your portfolio:\n- ${summaryLines.join('\n- ')}\n\nLet's discuss starting this project!`;
    window.open(`${profile.whatsappUrl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    onNotify?.('Opening WhatsApp', `Quote estimate: $${min} - $${max}`);
  };

  const attachToForm = () => {
    onAttachQuote?.({
      subject: `Project Quote: ${selectedType.label} ($${min} - $${max})`,
      message: `Hi ${profile.displayName || 'Saif'},\n\nI used your Cost Estimator and would like to discuss this project:\n- ${summaryLines.join('\n- ')}\n\nAdditional details:\n`,
    });
  };

  return (
    <section id="estimator" className="py-10 sm:py-14">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="scale" duration={620}>
          <div
            className="glass-card rounded-3xl p-4 sm:p-6 lg:p-8 relative overflow-hidden"
            style={{ borderColor: 'var(--border-accent)' }}
          >
            {/* Ambient glow corner */}
            <div
              className="animate-orb absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-25 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #38bdf8)' }}
            />

          <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0"
                  style={{
                    background: 'var(--bg-pill)',
                    borderColor: 'var(--border-accent)',
                    color: 'var(--accent-soft)',
                  }}
                >
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                    Instant Project Cost Estimator
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Select your scope and get an immediate ballpark quote.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setType(t.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      type === t.id ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
                <select
                  aria-label="Project pages"
                  value={pages}
                  onChange={(e) => setPages(e.target.value)}
                  className="surface-input w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-medium cursor-pointer"
                >
                  {PAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Timeline urgency"
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="surface-input w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-medium cursor-pointer"
                >
                  <option value="standard">Standard Timeline</option>
                  <option value="fast">Fast Track (+20%)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0 xl:pl-6 xl:border-l" style={{ borderColor: 'var(--border-subtle)' }}>
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Estimated Budget
                </span>
                <strong className="text-2xl sm:text-3xl font-extrabold text-gradient">
                  ${min} – ${max}
                </strong>
              </div>

              <div className="flex flex-wrap gap-2">
                {sections.contact && onAttachQuote && (
                  <button
                    type="button"
                    onClick={attachToForm}
                    className="btn-secondary inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-violet-400" /> Attach to Form
                  </button>
                )}
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="btn-primary inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Quote
                </button>
              </div>
            </div>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
