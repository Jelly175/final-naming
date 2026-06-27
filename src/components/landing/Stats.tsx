'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '2,000+', label: 'Families Served' },
  { value: '4.9/5', label: 'Average Rating' },
  { value: '5,000+', label: 'Names Curated' },
  { value: '98%', label: 'Satisfaction Rate' },
];

export function Stats() {
  return (
    <section className="py-16 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-heading text-primary mb-1">{stat.value}</p>
              <p className="text-sm text-body">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
