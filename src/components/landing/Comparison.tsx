'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const features = [
  { name: 'Curated name lists', discover: true, personalize: true, complete: true },
  { name: 'Meaning & origin', discover: true, personalize: true, complete: true },
  { name: 'Parent combination', discover: false, personalize: true, complete: true },
  { name: 'Numerology', discover: false, personalize: true, complete: true },
  { name: 'Rashi alignment', discover: false, personalize: true, complete: true },
  { name: 'Kundali analysis', discover: false, personalize: false, complete: true },
  { name: 'Expert consultation', discover: false, personalize: false, complete: true },
  { name: 'Revision rounds', discover: false, personalize: false, complete: true },
];

export function Comparison() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Compare</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary">Package Comparison</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 pr-4 text-body font-medium">Feature</th>
                <th className="py-4 px-3 text-center text-primary font-semibold">Discover</th>
                <th className="py-4 px-3 text-center text-accent font-semibold">Personalize</th>
                <th className="py-4 px-3 text-center text-primary font-semibold">Complete</th>
              </tr>
            </thead>
            <tbody>
              {features.map((f) => (
                <tr key={f.name} className="border-b border-border/50">
                  <td className="py-3 pr-4 text-body">{f.name}</td>
                  {[f.discover, f.personalize, f.complete].map((val, i) => (
                    <td key={i} className="py-3 px-3 text-center">
                      {val ? (
                        <Check className="w-4 h-4 text-success mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-border mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
