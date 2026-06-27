'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { ClipboardList, ArrowRight } from 'lucide-react';

export function AssessmentIntro() {
  return (
    <section className="py-20 md:py-28 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Quick Assessment</p>
            <h2 className="text-3xl md:text-4xl font-heading text-primary mb-4">
              4 Simple Questions. One Perfect Recommendation.
            </h2>
            <p className="text-body leading-relaxed mb-6">
              Tell us about your preferences and we&apos;ll recommend the ideal naming package for your family — no guesswork, no overwhelm.
            </p>
            <ul className="space-y-3 mb-8">
              {['Who are you naming?', 'Has your baby been born?', 'What matters most to you?', 'Include astrology?'].map((q, i) => (
                <li key={q} className="flex items-center gap-3 text-sm text-body">
                  <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  {q}
                </li>
              ))}
            </ul>
            <Link href="/assessment">
              <Button className="group">
                Start Assessment <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-card rounded-3xl border border-border p-8 shadow-lg shadow-primary/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-primary text-sm">Your Assessment</p>
                  <p className="text-xs text-body">Question 1 of 4</p>
                </div>
              </div>
              <p className="font-heading text-xl text-primary mb-6">Who are you naming?</p>
              <div className="space-y-3">
                {['Boy', 'Girl', 'Twins'].map((opt) => (
                  <div key={opt} className="p-4 rounded-xl border border-border text-sm font-medium text-primary hover:border-accent/40 transition-colors cursor-default">
                    {opt}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
