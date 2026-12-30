import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, RotateCcw } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export default function ContactForm({ inquiryDraft, onClearDraft, onNotify }) {
  const { data } = usePortfolio();
  const { profile } = data;

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [gmailFallback, setGmailFallback] = useState('');

  useEffect(() => {
    if (inquiryDraft?.subject || inquiryDraft?.message) {
      setFormSubject(inquiryDraft.subject || '');
      setFormMsg(inquiryDraft.message || '');
    }
  }, [inquiryDraft]);

  const buildBody = () => `Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMsg}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = formSubject.trim() || 'Portfolio Inquiry';
    const body = buildBody();
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setGmailFallback(gmailUrl);
    window.location.href = mailto;
    onNotify?.('Opening Email Client', `Prepared message to ${profile.email}`);
  };

  const handleSendWhatsApp = () => {
    if (!formName.trim() || !formMsg.trim()) {
      onNotify?.('Missing Details', 'Enter your name and message first.', 'error');
      return;
    }
    const text = `Hi ${profile.displayName || 'Saif'},\nSubject: ${
      formSubject.trim() || 'Portfolio Inquiry'
    }\n${buildBody()}`;
    window.open(
      `${profile.whatsappUrl}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    onNotify?.('Opening WhatsApp', 'Your message is ready to send.');
  };

  const handleReset = () => {
    setFormName('');
    setFormEmail('');
    setFormSubject('');
    setFormMsg('');
    setGmailFallback('');
    onClearDraft?.();
  };

  return (
    <div>
      <div className="glass-card rounded-3xl p-4 sm:p-8">
        <div className="flex items-center justify-between gap-2 mb-5">
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Send className="w-5 h-5 text-violet-400" />
            Send a Message
          </h3>
          {(formName || formEmail || formSubject || formMsg) && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-mono font-semibold hover:text-rose-400 inline-flex items-center gap-1 cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="form-name"
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                Your Name *
              </label>
              <input
                type="text"
                id="form-name"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="John Doe"
                className="surface-input w-full px-4 py-3 rounded-xl text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="form-email"
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                Your Email *
              </label>
              <input
                type="email"
                id="form-email"
                required
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                placeholder="john@example.com"
                className="surface-input w-full px-4 py-3 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="form-subject"
              className="block text-xs font-medium mb-1.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              Subject
            </label>
            <input
              type="text"
              id="form-subject"
              value={formSubject}
              onChange={(e) => setFormSubject(e.target.value)}
              placeholder="React Web App / Hiring Inquiry"
              className="surface-input w-full px-4 py-3 rounded-xl text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="form-msg"
              className="block text-xs font-medium mb-1.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              Your Message *
            </label>
            <textarea
              id="form-msg"
              rows={4}
              required
              value={formMsg}
              onChange={(e) => setFormMsg(e.target.value)}
              placeholder="Tell me about your project, timeline, or role..."
              className="surface-input w-full px-4 py-3 rounded-xl text-sm resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 py-3 px-5 rounded-xl btn-primary font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex-1 py-3 px-5 rounded-xl font-bold text-sm border border-emerald-400/35 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" /> Send via WhatsApp
            </button>
          </div>

          {gmailFallback && (
            <p role="status" className="text-xs leading-relaxed pt-1" style={{ color: 'var(--text-muted)' }}>
              Email app should open now. If nothing opened,{' '}
              <a
                href={gmailFallback}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline hover:text-violet-400"
                style={{ color: 'var(--accent-soft)' }}
              >
                write it in Gmail ↗
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
