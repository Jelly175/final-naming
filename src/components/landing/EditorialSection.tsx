'use client';

import { motion } from 'framer-motion';

export function EditorialSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-accent text-4xl mb-6 font-heading">&ldquo;</p>
          <blockquote className="text-2xl md:text-3xl font-heading text-primary leading-relaxed mb-8">
            A name is the first gift you give your child — one they will carry through every chapter of their life.
          </blockquote>
          <p className="text-body">
            In Indian tradition, a name is not merely a label. It is a blessing, a vibration, a destiny written in sound.
            At FindBabyNames, we honor this sacred responsibility with the care and expertise it deserves.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
