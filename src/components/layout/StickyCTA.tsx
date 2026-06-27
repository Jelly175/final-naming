'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

export function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 600);
  });

  if (!visible) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-30 p-4 bg-card/95 backdrop-blur-md border-t border-border md:hidden"
    >
      <Link href="/assessment">
        <Button className="w-full" size="lg">
          Start 30-Second Assessment
        </Button>
      </Link>
    </motion.div>
  );
}
