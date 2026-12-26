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

  useEffect(() => {
    if (inquiryDraft?.subject || inquiryDraft?.message) {
      setFormSubject(inquiryDraft.subject || '');
      setFormMsg(inquiryDraft.message || '');
    }
  }, [inquiryDraft]);

  const buildBody = () =>
    `Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMsg}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = formSubject.trim() || 'Portfolio Inquiry';
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      buildBody()
    )}`;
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
    onClearDraft?.();
  };

  return (
    <div className="lg:col-span-7">
      <div className="bg-white neo-box rounded-2xl p-5 sm:p-7">
        <div className="flex items-center justify-between gap-2 mb-5">
          <h3 className="text-lg sm:text-xl font-black text-[#14171F] flex items-center gap-2">
            <Send className="w-5 h-5 text-[#2563EB]" />
            Send Quick Message
          </h3>
          {(formName || formEmail || formSubject || formMsg) && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-mono font-bold text-[#14171F]/60 hover:text-[#E85D3F] inline-flex items-center gap-1 cursor-pointer"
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
                className="block text-[11px] font-mono font-bold text-[#14171F]/70 mb-1.5"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] text-[#14171F] placeholder-[#14171F]/40 focus:outline-none focus:border-[#2563EB] text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="form-email"
                className="block text-[11px] font-mono font-bold text-[#14171F]/70 mb-1.5"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] text-[#14171F] placeholder-[#14171F]/40 focus:outline-none focus:border-[#2563EB] text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="form-subject"
              className="block text-[11px] font-mono font-bold text-[#14171F]/70 mb-1.5"
            >
              Subject
            </label>
            <input
              type="text"
              id="form-subject"
              value={formSubject}
              onChange={(e) => setFormSubject(e.target.value)}
              placeholder="Frontend Development / Hiring Inquiry"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] text-[#14171F] placeholder-[#14171F]/40 focus:outline-none focus:border-[#2563EB] text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="form-msg"
              className="block text-[11px] font-mono font-bold text-[#14171F]/70 mb-1.5"
            >
              Message *
            </label>
            <textarea
              id="form-msg"
              rows={4}
              required
              value={formMsg}
              onChange={(e) => setFormMsg(e.target.value)}
              placeholder="Describe your project or role details..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F5F0] border-[1.5px] border-[#14171F] text-[#14171F] placeholder-[#14171F]/40 focus:outline-none focus:border-[#2563EB] text-sm resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              className="flex-1 py-3 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm neo-btn inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Send via Email
            </button>
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex-1 py-3 px-5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#14171F] font-bold text-sm neo-btn inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" /> Send via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
