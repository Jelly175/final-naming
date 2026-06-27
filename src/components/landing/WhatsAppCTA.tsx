'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export function WhatsAppCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-3xl border border-border p-8 md:p-12 text-center"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#25D366]/10 flex items-center justify-center">
            <MessageCircle className="w-8 h-8 text-[#25D366]" />
          </div>
          <h2 className="text-2xl md:text-3xl font-heading text-primary mb-4">
            Have Questions? Chat With Us
          </h2>
          <p className="text-body mb-8 max-w-lg mx-auto">
            Our naming experts are available on WhatsApp to help you choose the right package and answer any questions.
          </p>
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi! I'm interested in FindBabyNames.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="accent" size="lg" className="bg-[#25D366] hover:bg-[#20BD5A]">
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat on WhatsApp
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
