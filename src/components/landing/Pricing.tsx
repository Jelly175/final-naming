'use client';

import { motion } from 'framer-motion';
import { PricingCard } from '@/components/ui/PricingCard';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const packages = [
  {
    slug: 'discover',
    name: 'Discover',
    description: 'Explore a vast collection of beautiful names.',
    pricePaise: 59900,
    features: [
      '2000+ curated baby names',
      'Meaning & origin for each name',
      'Filter by starting letter',
      'Gender-specific collections',
      'PDF delivered in 24 hours',
    ],
    isPopular: false,
  },
  {
    slug: 'personalize',
    name: 'Personalize',
    description: 'Hand-picked names tailored to your family.',
    pricePaise: 149900,
    features: [
      '40 hand-picked names',
      'Parent name combination',
      'Numerology compatibility',
      'Rashi alignment',
      'Delivered in 48 hours',
    ],
    isPopular: true,
  },
  {
    slug: 'complete',
    name: 'Complete',
    description: 'The ultimate Vedic naming experience.',
    pricePaise: 299900,
    features: [
      'Everything in Personalize',
      'Full Kundali analysis',
      '30-min expert consultation',
      '3 revision rounds',
      'Delivered in 72 hours',
    ],
    isPopular: false,
  },
];

export function Pricing() {
  return (
    <section id="packages" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Packages</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-4">Choose Your Journey</h2>
          <p className="text-body max-w-2xl mx-auto">
            Not sure which package? Take our 30-second assessment for a personalized recommendation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <PricingCard
                name={pkg.name}
                description={pkg.description}
                pricePaise={pkg.pricePaise}
                features={pkg.features}
                isPopular={pkg.isPopular}
                ctaLabel="Get Started"
                onSelect={() => {
                  window.location.href = '/assessment';
                }}
              />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/assessment">
            <Button variant="outline" size="lg">Not sure? Take the Assessment</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
