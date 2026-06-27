'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AssessmentAnswers, RecommendationResult } from '@/types';

interface AssessmentState {
  sessionId: string;
  currentStep: number;
  answers: Partial<AssessmentAnswers>;
  recommendation: RecommendationResult | null;
  selectedPackage: string | null;
  selectedAddons: string[];
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  setAnswer: <K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) => void;
  setStep: (step: number) => void;
  setRecommendation: (rec: RecommendationResult) => void;
  setSelectedPackage: (slug: string) => void;
  toggleAddon: (slug: string) => void;
  setCustomerInfo: (info: Partial<AssessmentState['customerInfo']>) => void;
  reset: () => void;
}

const generateSessionId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

export const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set) => ({
      sessionId: generateSessionId(),
      currentStep: 0,
      answers: {},
      recommendation: null,
      selectedPackage: null,
      selectedAddons: [],
      customerInfo: { name: '', email: '', phone: '' },

      setAnswer: (key, value) =>
        set((state) => ({
          answers: { ...state.answers, [key]: value },
        })),

      setStep: (step) => set({ currentStep: step }),

      setRecommendation: (rec) =>
        set({ recommendation: rec, selectedPackage: rec.recommendedPackage }),

      setSelectedPackage: (slug) => set({ selectedPackage: slug }),

      toggleAddon: (slug) =>
        set((state) => ({
          selectedAddons: state.selectedAddons.includes(slug)
            ? state.selectedAddons.filter((a) => a !== slug)
            : [...state.selectedAddons, slug],
        })),

      setCustomerInfo: (info) =>
        set((state) => ({
          customerInfo: { ...state.customerInfo, ...info },
        })),

      reset: () =>
        set({
          sessionId: generateSessionId(),
          currentStep: 0,
          answers: {},
          recommendation: null,
          selectedPackage: null,
          selectedAddons: [],
          customerInfo: { name: '', email: '', phone: '' },
        }),
    }),
    { name: 'fbn-assessment' }
  )
);
