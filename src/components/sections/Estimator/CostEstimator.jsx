import React, { useState } from 'react';
import { MessageSquare, Mail } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

const TYPES = [
  { id: 'frontend', label: 'Frontend Web App', base: 150 },
  { id: 'fullstack', label: 'Full-Stack', base: 300 },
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
    <section id="estimator" className="py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#14171F] text-white rounded-2xl px-5 py-5 border-2 border-[#14171F] shadow-[5px_5px_0px_#2563EB] flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono font-bold text-[#38BDF8] tracking-wide">
                PROJECT COST ESTIMATOR
              </span>
              <span className="text-slate-400 font-mono">// Select Scope For Instant Quote</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setType(t.id)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer border ${
                    type === t.id
                      ? 'bg-[#2563EB] text-white border-[#38BDF8]'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
              <select
                aria-label="Project pages"
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-100 border border-slate-600 focus:outline-none focus:border-[#38BDF8]"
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
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-100 border border-slate-600 focus:outline-none focus:border-[#38BDF8]"
              >
                <option value="standard">Standard Timeline</option>
                <option value="fast">Fast Track (+20%)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="text-xs text-slate-300">
              <span className="block text-[10px] font-mono text-slate-400">ESTIMATED BUDGET</span>
              <strong className="text-xl font-black text-[#38BDF8]">
                ${min} - ${max}
              </strong>
            </div>

            {sections.contact && onAttachQuote && (
              <button
                type="button"
                onClick={attachToForm}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white hover:bg-[#DBEAFE] text-[#14171F] text-xs font-bold cursor-pointer transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#2563EB]" /> Send via Form
              </button>
            )}

            <button
              type="button"
              onClick={sendWhatsApp}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#E85D3F] hover:bg-[#d94d30] text-white text-xs font-bold cursor-pointer transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
