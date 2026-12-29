import React from 'react';
import SectionHeader from '../../common/SectionHeader';
import ScrollReveal from '../../common/ScrollReveal';
import ContactLinks from './ContactLinks';
import ContactForm from './ContactForm';

export default function Contact({ onCopy, onNotify, inquiryDraft, onClearDraft }) {
  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Contact"
          title="Let's Work Together"
          subtitle="Have a project in mind or want to hire me? Reach out directly—I typically respond within a few hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-5">
            <ScrollReveal variant="fade-right" delay={60}>
              <ContactLinks onCopy={onCopy} />
            </ScrollReveal>
          </div>
          <div className="lg:col-span-7">
            <ScrollReveal variant="fade-left" delay={120}>
              <ContactForm
                inquiryDraft={inquiryDraft}
                onClearDraft={onClearDraft}
                onNotify={onNotify}
              />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
