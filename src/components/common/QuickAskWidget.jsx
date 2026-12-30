import React, { useState, useEffect, useRef, useMemo } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function QuickAskWidget() {
  const { data } = usePortfolio();
  const { profile, projects, skills, services, education, certificates } = data;

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const logRef = useRef(null);
  const inputRef = useRef(null);

  const firstName = (profile.displayName || profile.name || 'Saif').split(' ')[0];

  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        me: false,
        text: `Hi! Ask me anything about ${firstName}'s projects, skills, services, education, or contact details.`,
      },
    ]);
  }, [firstName]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const rules = useMemo(() => {
    const projectSummary = projects.map((p) => `${p.title} (${p.subtitle})`).join(', ');
    const skillSummary = skills
      .flatMap((cat) => cat.skills.map((s) => s.name))
      .slice(0, 12)
      .join(', ');
    const serviceSummary = services.map((s) => s.title).join(', ');
    const eduSummary = education
      .map((e) => `${e.degree} at ${e.institution} (${e.period})`)
      .join(' · ');
    const certSummary = (certificates || []).map((c) => `${c.title} (${c.year})`).join(', ');

    return [
      {
        pattern: /project|built|work|portfolio|demo|budget|game|arcade|cctv|edu-sys/i,
        answer: projects.length
          ? `${firstName} has ${projects.length} featured projects: ${projectSummary}. Click any card to inspect details or launch live demos!`
          : 'No projects are listed yet.',
      },
      {
        pattern: /skill|tech|stack|language|react|django|python|tailwind|js|javascript/i,
        answer: skillSummary
          ? `Core skills include: ${skillSummary}. Scroll to the Skills section to try the interactive orbital wheel!`
          : 'Skills are being updated.',
      },
      {
        pattern: /service|offer|price|cost|quote|freelance|build for me/i,
        answer: serviceSummary
          ? `Services offered: ${serviceSummary}. Use the Cost Estimator on the page for an instant quote!`
          : 'Reach out directly to discuss your project scope.',
      },
      {
        pattern: /educat|college|degree|study|universit|school|adp|riphah/i,
        answer: eduSummary
          ? `Education: ${eduSummary}.`
          : 'Education details are available in the CV modal.',
      },
      {
        pattern: /cert|course|badge|workshop/i,
        answer: certSummary
          ? `Certifications & courses: ${certSummary}. Flip through the Certificates book on the page!`
          : 'Certifications can be added anytime in the Admin panel.',
      },
      {
        pattern: /contact|email|mail|hire|reach|phone|mobile|whatsapp|number|call|location|city/i,
        answer: `You can reach ${firstName} at ${profile.email}, call/WhatsApp ${profile.phoneDisplay}, or connect via LinkedIn (${profile.linkedinHandle || 'profile'}). Based in ${profile.location}.`,
      },
      {
        pattern: /resume|cv|download/i,
        answer: `Click "Download CV" in the top bar or inside the About section to view, copy, or print the full resume summary.`,
      },
      {
        pattern: /^\s*(hi|hello|hey|salam|assalam)/i,
        answer: `Hello! Ask me about ${firstName}'s projects, skills, services, certificates, education, or how to get in touch.`,
      },
    ];
  }, [certificates, education, firstName, profile, projects, services, skills]);

  const ask = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const hit = rules.find((r) => r.pattern.test(clean));
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, me: true, text: clean },
      {
        id: `a-${Date.now() + 1}`,
        me: false,
        text: hit
          ? hit.answer
          : `I don't have an instant answer for that. Try asking about projects, skills, services, education, certificates, or contact — or email ${profile.email}.`,
      },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    ask(input);
    setInput('');
  };

  const quickPrompts = [
    'What are your top skills?',
    'Tell me about your projects',
    'What services do you offer?',
    'How can I contact you?',
  ];

  return (
    <div className="no-print">
      {/* Chat Dialog */}
      {open && (
        <div
          role="dialog"
          aria-label={`Quick answers about ${firstName}`}
          className="fixed bottom-[136px] md:bottom-28 right-3 sm:right-6 z-50 w-[min(24rem,calc(100vw-1.5rem))] max-h-[min(32rem,calc(100dvh-11rem))] rounded-3xl border flex flex-col overflow-hidden animate-fadeIn shadow-2xl"
          style={{
            background: 'var(--bg-card-solid)',
            borderColor: 'var(--border-accent)',
            color: 'var(--text-primary)',
            boxShadow: '0 24px 60px -12px rgba(0,0,0,0.7), 0 0 36px -16px rgba(124,58,237,0.5)',
          }}
        >
          {/* Head */}
          <div
            className="flex items-center justify-between gap-2 px-4 py-3 border-b"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-surface)' }}
          >
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider" style={{ color: 'var(--accent-soft)' }}>
                Ask about {firstName}
              </p>
              <p className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                Instant answers · Live from portfolio
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick answers"
              className="w-8 h-8 rounded-xl btn-secondary flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Log */}
          <div ref={logRef} role="log" className="flex-1 min-h-[140px] overflow-y-auto p-3.5 space-y-2.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                  m.me ? 'ml-auto text-white rounded-br-sm' : 'rounded-bl-sm border'
                }`}
                style={
                  m.me
                    ? { background: 'linear-gradient(135deg, #970e20, #d8182f)' }
                    : {
                        background: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div
            className="flex flex-wrap gap-1.5 px-3.5 py-2.5 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => ask(prompt)}
                className="px-2.5 py-1 rounded-full text-[10px] font-medium border hover:border-violet-400 transition-colors cursor-pointer"
                style={{
                  background: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex gap-2 p-3 border-t"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-surface)' }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills…"
              aria-label="Your question"
              className="surface-input flex-1 min-w-0 px-3 py-2 rounded-xl text-xs"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="btn-primary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Rotating Ring Floating Action Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Ask about ${firstName}`}
        aria-expanded={open}
        title={`Ask about ${firstName}`}
        className="fixed bottom-[72px] md:bottom-5 right-3.5 md:right-5 z-40 w-12 h-12 sm:w-20 sm:h-20 grid place-items-center cursor-pointer group"
      >
        <svg
          className="hidden sm:block col-start-1 row-start-1 w-full h-full animate-ring-spin pointer-events-none"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <path
            id="quickAskRingPath"
            d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0"
            fill="none"
          />
          <text
            fill="var(--text-primary)"
            fontSize="10"
            fontWeight="700"
            className="font-mono"
            opacity="0.8"
          >
            <textPath href="#quickAskRingPath" textLength="238">
              ASK HERE • ASK HERE •{' '}
            </textPath>
          </text>
        </svg>
        <span
          className="col-start-1 row-start-1 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white shadow-xl transition-transform group-hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #970e20, #d8182f)',
            boxShadow: '0 0 26px rgba(216, 24, 47, 0.6)',
          }}
        >
          {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        </span>
      </button>
    </div>
  );
}
