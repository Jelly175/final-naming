'use client';

import { Card } from './Card';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReviewCardProps {
  name: string;
  location: string;
  rating: number;
  review: string;
  packageName?: string;
  className?: string;
}

export function ReviewCard({ name, location, rating, review, packageName, className }: ReviewCardProps) {
  return (
    <Card className={cn('h-full', className)} padding="lg">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn('w-4 h-4', i < rating ? 'text-accent fill-accent' : 'text-border')}
          />
        ))}
      </div>
      <p className="text-body text-sm leading-relaxed mb-6">&ldquo;{review}&rdquo;</p>
      <div>
        <p className="font-semibold text-primary text-sm">{name}</p>
        <p className="text-xs text-body">{location}{packageName && ` · ${packageName}`}</p>
      </div>
    </Card>
  );
}
