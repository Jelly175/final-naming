'use client';

import { motion } from 'framer-motion';

const logos = [
  'The Times of India', 'Hindustan Times', 'YourStory', 'India Today',
  'NDTV', 'Economic Times',
];

export function LogoCloud() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-center text-xs text-body/60 uppercase tracking-wider mb-8">As featured in</p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
          {logos.map((logo, i) => (
            <motion.span
              key={logo}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-sm font-semibold text-primary/40 hover:text-primary/60 transition-colors"
            >
              {logo}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
