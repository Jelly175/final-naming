'use client';

import { motion } from 'framer-motion';
import { Search, Sparkles, Crown, Check } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Take the Assessment',
    description: 'Answer 4 quick questions about your preferences, family, and naming goals.',
  },
  {
    icon: Sparkles,
    step: '02',
    title: 'Get Your Recommendation',
    description: 'Our engine analyzes your answers and recommends the perfect package for you.',
  },
  {
    icon: Crown,
    step: '03',
    title: 'Receive Your Report',
    description: 'Get a beautifully curated name report delivered to your dashboard and WhatsApp.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Simple Process</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary">How It Works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="relative mb-6">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <span className="absolute -top-2 -right-2 md:right-auto md:-left-2 w-8 h-8 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {item.step}
                </span>
              </div>
              <h3 className="font-heading text-xl text-primary mb-3">{item.title}</h3>
              <p className="text-sm text-body leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl border border-border p-6">
            <h4 className="font-semibold text-primary mb-4 text-center">What&apos;s included in every package</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {['Meaning & origin analysis', 'Gender-specific curation', 'Cultural relevance check', 'PDF report delivery', 'Dashboard access', 'WhatsApp updates'].map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-body">
                  <Check className="w-4 h-4 text-success shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
