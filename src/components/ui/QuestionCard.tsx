'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface QuestionCardProps {
  question: string;
  subtitle?: string;
  options: { value: string; label: string; icon?: string }[];
  selected?: string;
  onSelect: (value: string) => void;
}

export function QuestionCard({ question, subtitle, options, selected, onSelect }: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg mx-auto"
    >
      <h2 className="text-2xl md:text-3xl font-heading text-primary text-center mb-2">{question}</h2>
      {subtitle && <p className="text-body text-center mb-8">{subtitle}</p>}
      <div className="grid gap-3">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={cn(
              'flex items-center gap-4 p-4 md:p-5 rounded-2xl border-2 transition-all duration-200 text-left',
              selected === option.value
                ? 'border-accent bg-accent/5 shadow-sm'
                : 'border-border bg-card hover:border-accent/40 hover:shadow-sm'
            )}
          >
            {option.icon && <span className="text-2xl">{option.icon}</span>}
            <span className="flex-1 font-medium text-primary">{option.label}</span>
            {selected === option.value && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                <Check className="w-5 h-5 text-accent" />
              </motion.div>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
