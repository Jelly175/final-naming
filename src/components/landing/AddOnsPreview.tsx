'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { formatPrice } from '@/lib/constants';

const addons = [
  { name: 'Rare Name Collection', price: 49900, description: '50 exclusive rare names' },
  { name: 'Nickname Suggestions', price: 29900, description: '10 creative nicknames' },
  { name: 'Personalized Kundali', price: 99900, description: 'Full birth chart analysis' },
  { name: 'Audio Name Story', price: 39900, description: 'Beautiful audio narration' },
];

export function AddOnsPreview() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Enhance</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-4">Optional Add-Ons</h2>
          <p className="text-body max-w-2xl mx-auto">
            Customize your package with modular add-ons. Available during checkout after your assessment.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {addons.map((addon, i) => (
            <motion.div
              key={addon.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-5 rounded-2xl bg-card border border-border text-center"
            >
              <div className="w-8 h-8 mx-auto mb-3 rounded-lg bg-accent/10 flex items-center justify-center">
                <Plus className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-semibold text-primary text-sm mb-1">{addon.name}</h3>
              <p className="text-xs text-body mb-3">{addon.description}</p>
              <p className="text-accent font-semibold text-sm">{formatPrice(addon.price)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
