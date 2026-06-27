'use client';

import { Card } from './Card';
import { Button } from './Button';
import { Sparkles } from 'lucide-react';

interface RecommendationCardProps {
  packageName: string;
  confidence: number;
  reasons: string[];
  onContinue: () => void;
}

export function RecommendationCard({
  packageName,
  confidence,
  reasons,
  onContinue,
}: RecommendationCardProps) {
  return (
    <Card variant="elevated" padding="lg" className="max-w-lg mx-auto text-center">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center">
        <Sparkles className="w-8 h-8 text-accent" />
      </div>
      <p className="text-sm text-accent font-semibold uppercase tracking-wider mb-2">Recommended for You</p>
      <h2 className="text-3xl font-heading text-primary mb-2">{packageName}</h2>
      <p className="text-body mb-6">{confidence}% match based on your preferences</p>
      <div className="text-left space-y-2 mb-8">
        {reasons.map((reason) => (
          <div key={reason} className="flex items-start gap-2 text-sm text-body">
            <span className="text-accent mt-0.5">✦</span>
            {reason}
          </div>
        ))}
      </div>
      <Button size="lg" className="w-full" onClick={onContinue}>
        Continue with {packageName}
      </Button>
    </Card>
  );
}
