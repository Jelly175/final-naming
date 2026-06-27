'use client';

import { useAssessmentStore } from '@/store/assessment-store';
import { QuestionCard } from '@/components/ui/QuestionCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { RecommendationCard } from '@/components/ui/RecommendationCard';
import { PricingCard } from '@/components/ui/PricingCard';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { calculateRecommendation } from '@/lib/recommendation';
import { formatPrice } from '@/lib/constants';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AssessmentAnswers } from '@/types';

const QUESTIONS = [
  {
    key: 'namingFor' as const,
    question: 'Who are you naming?',
    options: [
      { value: 'boy', label: 'Boy', icon: '👦' },
      { value: 'girl', label: 'Girl', icon: '👧' },
      { value: 'twins', label: 'Twins', icon: '👶👶' },
    ],
  },
  {
    key: 'babyBorn' as const,
    question: 'Has your baby been born?',
    options: [
      { value: 'yes', label: 'Yes, already born', icon: '🎉' },
      { value: 'expected', label: 'Expected / Due soon', icon: '🤰' },
    ],
  },
  {
    key: 'priority' as const,
    question: 'What matters most to you?',
    options: [
      { value: 'browse', label: 'Browse Names', icon: '📖' },
      { value: 'personalized', label: 'Personalized Suggestions', icon: '✨' },
      { value: 'complete', label: 'Complete Guidance', icon: '🙏' },
    ],
  },
  {
    key: 'astrologyIncluded' as const,
    question: 'Would you like astrology included?',
    options: [
      { value: 'yes', label: 'Yes, include astrology', icon: '⭐' },
      { value: 'no', label: 'No, just names & meanings', icon: '💫' },
    ],
  },
];

const PACKAGES = [
  { slug: 'discover', name: 'Discover', description: '2000+ curated names', pricePaise: 59900, features: ['2000+ names', 'Meanings & origins', '24hr delivery'], isPopular: false },
  { slug: 'personalize', name: 'Personalize', description: '40 hand-picked names', pricePaise: 149900, features: ['40 curated names', 'Numerology & Rashi', '48hr delivery'], isPopular: true },
  { slug: 'complete', name: 'Complete', description: 'Full Vedic guidance', pricePaise: 299900, features: ['Everything included', 'Kundali & consultation', '72hr delivery'], isPopular: false },
];

const ADDONS = [
  { slug: 'rare-names', name: 'Rare Name Collection', description: '50 exclusive rare names', pricePaise: 49900 },
  { slug: 'nicknames', name: 'Nickname Suggestions', description: '10 creative nicknames', pricePaise: 29900 },
  { slug: 'kundali', name: 'Personalized Kundali', description: 'Full birth chart analysis', pricePaise: 99900 },
  { slug: 'audio-story', name: 'Audio Name Story', description: 'Audio narration of meaning', pricePaise: 39900 },
];

type FlowStep = 'questions' | 'loading' | 'recommendation' | 'addons' | 'summary';

export function AssessmentFlow() {
  const router = useRouter();
  const store = useAssessmentStore();
  const [flowStep, setFlowStep] = useState<FlowStep>('questions');
  const [questionIndex, setQuestionIndex] = useState(0);

  const currentQuestion = QUESTIONS[questionIndex];
  const currentAnswer = store.answers[currentQuestion?.key];

  const handleSelect = (value: string) => {
    store.setAnswer(currentQuestion.key, value as AssessmentAnswers[typeof currentQuestion.key]);
    if (questionIndex < QUESTIONS.length - 1) {
      setTimeout(() => setQuestionIndex(questionIndex + 1), 300);
    } else {
      setFlowStep('loading');
      setTimeout(() => {
        const answers = { ...store.answers, [currentQuestion.key]: value } as AssessmentAnswers;
        const rec = calculateRecommendation(answers);
        store.setRecommendation(rec);
        setFlowStep('recommendation');
      }, 4000);
    }
  };

  const selectedPkg = PACKAGES.find((p) => p.slug === store.selectedPackage);
  const selectedAddonItems = ADDONS.filter((a) => store.selectedAddons.includes(a.slug));
  const subtotal = (selectedPkg?.pricePaise || 0) + selectedAddonItems.reduce((s, a) => s + a.pricePaise, 0);

  const handleCheckout = () => {
    if (!store.customerInfo.name || !store.customerInfo.email || !store.customerInfo.phone) return;
    router.push('/checkout');
  };

  if (flowStep === 'loading') {
    return <Loader fullScreen />;
  }

  if (flowStep === 'recommendation' && store.recommendation) {
    const recPkg = PACKAGES.find((p) => p.slug === store.recommendation?.recommendedPackage);
    const topReasons = store.recommendation.scores[0]?.reasons || [];

    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <RecommendationCard
          packageName={recPkg?.name || 'Personalize'}
          confidence={store.recommendation.confidence}
          reasons={topReasons}
          onContinue={() => setFlowStep('addons')}
        />

        <div className="mt-12">
          <h3 className="text-center font-heading text-xl text-primary mb-6">Or choose a different package</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {PACKAGES.map((pkg) => (
              <PricingCard
                key={pkg.slug}
                {...pkg}
                isSelected={store.selectedPackage === pkg.slug}
                onSelect={() => store.setSelectedPackage(pkg.slug)}
                ctaLabel="Select"
              />
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" onClick={() => setFlowStep('addons')}>
              Continue with {recPkg?.name}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (flowStep === 'addons') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-heading text-primary text-center mb-2">Enhance Your Package</h2>
        <p className="text-body text-center mb-8">Optional add-ons to make your report even more special</p>

        <div className="space-y-3 mb-8">
          {ADDONS.map((addon) => {
            const isSelected = store.selectedAddons.includes(addon.slug);
            return (
              <button
                key={addon.slug}
                onClick={() => store.toggleAddon(addon.slug)}
                className={cn(
                  'w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left',
                  isSelected ? 'border-accent bg-accent/5' : 'border-border bg-card hover:border-accent/40'
                )}
              >
                <div>
                  <p className="font-medium text-primary">{addon.name}</p>
                  <p className="text-sm text-body">{addon.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-accent">{formatPrice(addon.pricePaise)}</span>
                  {isSelected && <Check className="w-5 h-5 text-accent" />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setFlowStep('summary')}>
            Skip Add-ons
          </Button>
          <Button className="flex-1" onClick={() => setFlowStep('summary')}>
            Continue
          </Button>
        </div>
      </div>
    );
  }

  if (flowStep === 'summary') {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <h2 className="text-2xl font-heading text-primary text-center mb-8">Order Summary</h2>

        <Card className="mb-6">
          <div className="flex justify-between mb-4">
            <div>
              <p className="font-semibold text-primary">{selectedPkg?.name} Package</p>
              <p className="text-sm text-body">{selectedPkg?.description}</p>
            </div>
            <p className="font-semibold text-primary">{formatPrice(selectedPkg?.pricePaise || 0)}</p>
          </div>

          {selectedAddonItems.map((addon) => (
            <div key={addon.slug} className="flex justify-between py-2 border-t border-border">
              <p className="text-sm text-body">{addon.name}</p>
              <p className="text-sm font-medium text-primary">{formatPrice(addon.pricePaise)}</p>
            </div>
          ))}

          <div className="flex justify-between pt-4 mt-4 border-t-2 border-border">
            <p className="font-semibold text-primary">Total</p>
            <p className="text-xl font-heading text-primary">{formatPrice(subtotal)}</p>
          </div>
        </Card>

        <div className="space-y-4 mb-6">
          <Input
            label="Full Name"
            placeholder="Your full name"
            value={store.customerInfo.name}
            onChange={(e) => store.setCustomerInfo({ name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@email.com"
            value={store.customerInfo.email}
            onChange={(e) => store.setCustomerInfo({ email: e.target.value })}
          />
          <Input
            label="Phone (WhatsApp)"
            type="tel"
            placeholder="+91 98765 43210"
            value={store.customerInfo.phone}
            onChange={(e) => store.setCustomerInfo({ phone: e.target.value })}
          />
        </div>

        <Button
          size="lg"
          className="w-full"
          onClick={handleCheckout}
          disabled={!store.customerInfo.name || !store.customerInfo.email || !store.customerInfo.phone}
        >
          Proceed to Checkout
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="mb-8">
        <ProgressBar value={questionIndex + 1} max={QUESTIONS.length} />
        <p className="text-sm text-body text-center mt-2">
          Question {questionIndex + 1} of {QUESTIONS.length}
        </p>
      </div>

      <QuestionCard
        question={currentQuestion.question}
        options={currentQuestion.options}
        selected={currentAnswer}
        onSelect={handleSelect}
      />

      {questionIndex > 0 && (
        <div className="text-center mt-6">
          <button
            onClick={() => setQuestionIndex(questionIndex - 1)}
            className="text-sm text-body hover:text-primary transition-colors"
          >
            ← Go back
          </button>
        </div>
      )}
    </div>
  );
}
