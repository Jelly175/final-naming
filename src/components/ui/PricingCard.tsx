'use client';

import { cn } from '@/lib/utils';
import { Card } from './Card';
import { Button } from './Button';
import { Star, Check } from 'lucide-react';
import { formatPrice } from '@/lib/constants';

interface PricingCardProps {
  name: string;
  description: string;
  pricePaise: number;
  features: string[];
  isPopular?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
  ctaLabel?: string;
}

export function PricingCard({
  name,
  description,
  pricePaise,
  features,
  isPopular,
  isSelected,
  onSelect,
  ctaLabel = 'Select Package',
}: PricingCardProps) {
  return (
    <Card
      className={cn(
        'relative flex flex-col h-full transition-all duration-300',
        isSelected && 'ring-2 ring-accent shadow-lg',
        isPopular && !isSelected && 'ring-1 ring-accent/30'
      )}
      padding="lg"
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
            <Star className="w-3 h-3 fill-current" /> Most Popular
          </span>
        </div>
      )}
      <div className="mb-6">
        <h3 className="text-xl font-heading text-primary mb-1">{name}</h3>
        <p className="text-sm text-body">{description}</p>
      </div>
      <div className="mb-6">
        <span className="text-3xl font-heading text-primary">{formatPrice(pricePaise)}</span>
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-body">
            <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
            {feature}
          </li>
        ))}
      </ul>
      {onSelect && (
        <Button
          variant={isSelected ? 'accent' : isPopular ? 'primary' : 'outline'}
          className="w-full"
          onClick={onSelect}
        >
          {isSelected ? 'Selected' : ctaLabel}
        </Button>
      )}
    </Card>
  );
}
