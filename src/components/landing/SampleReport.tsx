'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const sampleNames = [
  { name: 'Aarav', meaning: 'Peaceful, calm like the ocean', rashi: 'Mesha', numerology: '7' },
  { name: 'Ananya', meaning: 'Unique, one-of-a-kind', rashi: 'Kanya', numerology: '3' },
  { name: 'Vihaan', meaning: 'Dawn, first ray of sun', rashi: 'Vrishabha', numerology: '5' },
];

export function SampleReport() {
  return (
    <section className="py-20 md:py-28 bg-primary text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Preview</p>
          <h2 className="text-3xl md:text-4xl font-heading text-white mb-4">See What You&apos;ll Receive</h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Every report is beautifully crafted with detailed analysis for each recommended name.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="!bg-card" padding="lg">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-body uppercase tracking-wider">Sample Report</p>
                <p className="font-heading text-lg text-primary">Personalize Package</p>
              </div>
              <Badge variant="accent">40 Names</Badge>
            </div>

            <div className="space-y-4">
              {sampleNames.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-background border border-border"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-heading text-xl text-primary">{item.name}</h4>
                    <span className="text-xs text-accent font-semibold">#{i + 1}</span>
                  </div>
                  <p className="text-sm text-body mb-3">{item.meaning}</p>
                  <div className="flex gap-4 text-xs text-body">
                    <span>Rashi: <strong className="text-primary">{item.rashi}</strong></span>
                    <span>Numerology: <strong className="text-primary">{item.numerology}</strong></span>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-center text-xs text-body mt-6">+ 37 more curated names in your full report</p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
