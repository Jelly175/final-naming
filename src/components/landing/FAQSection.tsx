'use client';

import { FAQ } from '@/components/ui/FAQ';
import { faqItems } from '@/lib/faq-data';

export function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary">Common Questions</h2>
        </div>
        <FAQ items={faqItems} />
      </div>
    </section>
  );
}
