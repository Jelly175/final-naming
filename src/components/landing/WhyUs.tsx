'use client';

import { motion } from 'framer-motion';
import { Heart, Leaf, Gem, Compass } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Every Name Tells a Story',
    description: 'We don\'t just suggest names — we uncover the stories, meanings, and cultural significance behind each one.',
  },
  {
    icon: Leaf,
    title: 'Rooted in Heritage',
    description: 'From Sanskrit origins to regional traditions, we honor the rich tapestry of Indian naming customs.',
  },
  {
    icon: Gem,
    title: 'Curated, Not Generated',
    description: 'Every name in our reports is hand-selected by experts, not pulled from automated databases.',
  },
  {
    icon: Compass,
    title: 'Guided, Not Overwhelming',
    description: 'We reduce decision fatigue by narrowing thousands of options to the ones that truly fit your family.',
  },
];

export function WhyUs() {
  return (
    <section className="py-20 md:py-28 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Why Us</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary">More Than a Name List</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <item.icon className="w-6 h-6 text-accent" />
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
