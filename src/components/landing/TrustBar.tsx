'use client';

import { motion } from 'framer-motion';
import { Shield, Award, Users, Star } from 'lucide-react';

const trustItems = [
  { icon: Shield, label: 'Secure Payments', sub: 'Razorpay Protected' },
  { icon: Award, label: 'Vedic Experts', sub: 'Certified Astrologers' },
  { icon: Users, label: '2,000+ Families', sub: 'Happy Parents' },
  { icon: Star, label: '4.9/5 Rating', sub: '500+ Reviews' },
];

export function TrustBar() {
  return (
    <section className="py-12 border-y border-border bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3">
                <item.icon className="w-5 h-5 text-accent" />
              </div>
              <p className="font-semibold text-primary text-sm">{item.label}</p>
              <p className="text-xs text-body">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
