'use client';

import { motion } from 'framer-motion';
import { BookOpen, Moon, Hash, Heart } from 'lucide-react';

const authorities = [
  {
    icon: BookOpen,
    title: 'Vedic Tradition',
    description: 'Names rooted in ancient Sanskrit texts, Puranas, and timeless Indian naming customs passed through generations.',
  },
  {
    icon: Moon,
    title: 'Astrological Alignment',
    description: 'Rashi, Nakshatra, and planetary positions analyzed to find names that harmonize with your child\'s cosmic blueprint.',
  },
  {
    icon: Hash,
    title: 'Numerology',
    description: 'Chaldean and Vedic numerology applied to ensure your chosen name carries auspicious vibrations and destiny numbers.',
  },
  {
    icon: Heart,
    title: 'Family Harmony',
    description: 'Parent name combinations, sibling harmony, and cultural preferences woven into every recommendation.',
  },
];

export function Authority() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Our Expertise</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-4">
            Rooted in Tradition, Guided by Science
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Every recommendation blends centuries of Vedic wisdom with modern personalization — because your child&apos;s name deserves nothing less.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {authorities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-5 p-6 rounded-2xl bg-card border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-body leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
