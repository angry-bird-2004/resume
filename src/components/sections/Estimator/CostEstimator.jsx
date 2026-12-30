import React, { useState, useEffect } from 'react';
import { Calculator, MessageSquare, Mail } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import ScrollReveal from '../../common/ScrollReveal';

const DEFAULT_TYPES = [
  { id: 'frontend', label: 'Frontend App', base: 150 },
  { id: 'fullstack', label: 'Full-Stack', base: 300 },
  { id: 'landing', label: 'Landing Page', base: 110 },
  { id: 'bugfix', label: 'Bug Fix', base: 80 },
];

const DEFAULT_PAGE_OPTIONS = [
  { value: '1', label: '1 Page' },
  { value: '3', label: '3 - 5 Pages' },
  { value: '8', label: '6 - 10 Pages' },
];

function formatCurrencyPrefix(rawCurrency) {
  const trimmed = (rawCurrency || '$').trim();
  if (!trimmed) return '$';
  // Uppercase letter codes like "pkr" -> "PKR ", keep symbols like "$" as-is
  return /^[a-zA-Z]+$/.test(trimmed) ? `${trimmed.toUpperCase()} ` : trimmed;
}

export default function CostEstimator({ onAttachQuote, onNotify }) {
  const { data } = usePortfolio();
  const { profile, sections, estimator } = data;

  const config = estimator || {};
  const types =
    Array.isArray(config.types) && config.types.length > 0
      ? config.types
      : DEFAULT_TYPES;
  const pageOptions =
    Array.isArray(config.pageOptions) && config.pageOptions.length > 0
      ? config.pageOptions
      : DEFAULT_PAGE_OPTIONS;
  const perPageCost = Number.isFinite(Number(config.perPageCost))
    ? Number(config.perPageCost)
    : 25;
  const fastTrackMultiplier = Number.isFinite(Number(config.fastTrackMultiplier))
    ? Number(config.fastTrackMultiplier)
    : 1.2;
  const rangeMultiplier = Number.isFinite(Number(config.rangeMultiplier))
    ? Number(config.rangeMultiplier)
    : 1.3;
  const currency = formatCurrencyPrefix(config.currency);
  const title = config.title || 'Instant Project Cost Estimator';
  const subtitle =
    config.subtitle || 'Select your scope and get an immediate ballpark quote.';

  const [type, setType] = useState(types[0].id);
  const [pages, setPages] = useState(pageOptions[1]?.value || pageOptions[0].value);
  const [urgency, setUrgency] = useState('standard');

  useEffect(() => {
    if (!types.some((t) => t.id === type)) {
      setType(types[0].id);
    }
  }, [types, type]);

  useEffect(() => {
    if (!pageOptions.some((p) => p.value === pages)) {
      setPages(pageOptions[0].value);
    }
  }, [pageOptions, pages]);

  const selectedType = types.find((t) => t.id === type) || types[0];
  const selectedPageLabel =
    pageOptions.find((p) => p.value === pages)?.label || `${pages} Pages`;
  const pageCount = Math.max(0, parseInt(pages, 10) || 1);

  let total = (Number(selectedType.base) || 0) + pageCount * perPageCost;
  if (urgency === 'fast') total *= fastTrackMultiplier;
  const min = Math.round(total);
  const max = Math.round(total * rangeMultiplier);

  const summaryLines = [
    `Project Type: ${selectedType.label}`,
    `Scope: ${selectedPageLabel}`,
    `Timeline: ${urgency === 'fast' ? 'Fast Track' : 'Standard Timeline'}`,
    `Estimated Budget: ${currency}${min} - ${currency}${max}`,
  ];

  const sendWhatsApp = () => {
    const msg = `Hi ${profile.displayName || 'Saif'}, I calculated a quote on your portfolio:\n- ${summaryLines.join('\n- ')}\n\nLet's discuss starting this project!`;
    window.open(
      `${profile.whatsappUrl}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
    onNotify?.('Opening WhatsApp', `Quote estimate: ${currency}${min} - ${currency}${max}`);
  };

  const attachToForm = () => {
    onAttachQuote?.({
      subject: `Project Quote: ${selectedType.label} (${currency}${min} - ${currency}${max})`,
      message: `Hi ${profile.displayName || 'Saif'},\n\nI used your Cost Estimator and would like to discuss this project:\n- ${summaryLines.join('\n- ')}\n\nAdditional details:\n`,
    });
  };

  return (
    <section id="estimator" className="py-8 sm:py-14 overflow-x-clip">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="scale" duration={620}>
          <div
            className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 relative overflow-hidden"
            style={{ borderColor: 'var(--border-accent)' }}
          >
            {/* Ambient glow corner */}
            <div
              className="animate-orb absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, #970e20, #e6c07a)' }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
              {/* Left Controls */}
              <div className="space-y-3.5 sm:space-y-4 min-w-0 flex-1">
                <div className="flex items-start sm:items-center gap-2.5">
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
                  <div className="min-w-0">
                    <h3
                      className="text-base sm:text-lg font-extrabold leading-snug"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {subtitle}
                    </p>
                  </div>
                </div>

                {/* Project Type Pills */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                  {types.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setType(t.id)}
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all truncate ${
                        type === t.id ? 'btn-primary' : 'btn-secondary'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Scope & Timeline Selects */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-xl">
                  <select
                    aria-label="Project pages"
                    value={pages}
                    onChange={(e) => setPages(e.target.value)}
                    className="surface-input w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium cursor-pointer"
                  >
                    {pageOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Timeline urgency"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="surface-input w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium cursor-pointer"
                  >
                    <option value="standard">Standard Timeline</option>
                    <option value="fast">
                      Fast Track (+{Math.round((fastTrackMultiplier - 1) * 100)}%)
                    </option>
                  </select>
                </div>
              </div>

              {/* Right Quote Readout & Actions */}
              <div
                className="flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 shrink-0 lg:pl-6 xl:pl-8 lg:border-l"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="min-w-0">
                  <span
                    className="block text-[10px] font-mono uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Estimated Budget
                  </span>
                  <strong className="block text-xl sm:text-2xl xl:text-3xl font-extrabold text-gradient tabular-nums break-words">
                    {currency}
                    {min} – {currency}
                    {max}
                  </strong>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  {sections.contact && onAttachQuote && (
                    <button
                      type="button"
                      onClick={attachToForm}
                      className="btn-secondary min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                      <span>Attach to Form</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={sendWhatsApp}
                    className="btn-primary min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp Quote</span>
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