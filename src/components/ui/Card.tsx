import { cn } from '@/lib/utils';
import { type HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'bordered';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const variants = {
  default: 'bg-card',
  elevated: 'bg-card shadow-lg shadow-primary/5',
  bordered: 'bg-card border border-border',
};

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({ className, variant = 'bordered', padding = 'md', children, ...props }: CardProps) {
  return (
    <div
      className={cn('rounded-2xl', variants[variant], paddings[padding], className)}
      {...props}
    >
      {children}
    </div>
  );
}
