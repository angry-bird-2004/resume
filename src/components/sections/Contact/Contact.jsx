import React from 'react';
import SectionHeader from '../../common/SectionHeader';
import ContactLinks from './ContactLinks';
import ContactForm from './ContactForm';

export default function Contact({ onCopy, onNotify, inquiryDraft, onClearDraft }) {
  return (
    <section id="contact" className="py-10 sm:py-14 border-t-2 border-[#14171F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          compact
          align="center"
          tag="Get In Touch"
          title="Direct Contact Details"
          subtitle="All links are live and clickable. Send a message, copy contact info, or attach a quote estimate."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <ContactLinks onCopy={onCopy} />
          <ContactForm
            inquiryDraft={inquiryDraft}
            onClearDraft={onClearDraft}
            onNotify={onNotify}
          />
        </div>
      </div>
    </section>
  );
}
