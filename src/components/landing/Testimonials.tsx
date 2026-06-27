'use client';

import { motion } from 'framer-motion';
import { ReviewCard } from '@/components/ui/ReviewCard';

const testimonials = [
  {
    name: 'Priya & Rahul Sharma',
    location: 'Mumbai',
    rating: 5,
    review: 'We were overwhelmed with name choices. The Personalize package gave us 40 beautiful names, each with such thoughtful meaning. We found our daughter\'s name — Aanya — and couldn\'t be happier.',
    packageName: 'Personalize',
  },
  {
    name: 'Deepa Mehta',
    location: 'Bangalore',
    rating: 5,
    review: 'The astrology alignment was spot on. Our astrologer confirmed the rashi matching was perfect. The consultation in the Complete package was worth every rupee.',
    packageName: 'Complete',
  },
  {
    name: 'Ankit & Sneha Patel',
    location: 'Ahmedabad',
    rating: 5,
    review: 'For our twins, we needed expert guidance. The team understood our Gujarati heritage and suggested names that honor both our families. Absolutely wonderful service.',
    packageName: 'Complete',
  },
  {
    name: 'Kavitha Reddy',
    location: 'Hyderabad',
    rating: 5,
    review: 'The Discover package was perfect for us — we wanted to browse widely before deciding. 2000+ names organized beautifully. Found our son\'s name within a day!',
    packageName: 'Discover',
  },
  {
    name: 'Rohit & Meera Iyer',
    location: 'Chennai',
    rating: 5,
    review: 'The numerology analysis helped us avoid names with conflicting vibrations. Our baby\'s name has a destiny number of 1 — leadership and independence. Love it!',
    packageName: 'Personalize',
  },
  {
    name: 'Sunita Agarwal',
    location: 'Delhi',
    rating: 5,
    review: 'WhatsApp updates kept us informed throughout. The report was delivered ahead of schedule and the quality exceeded our expectations. Highly recommend!',
    packageName: 'Personalize',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-4">Loved by Parents Across India</h2>
          <p className="text-body">Join 2,000+ families who found their perfect baby name with us.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <ReviewCard {...t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
