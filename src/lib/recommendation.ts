import type { AssessmentAnswers, PackageScore, RecommendationResult } from '@/types';

interface WeightConfig {
  namingFor: Record<string, Record<string, number>>;
  babyBorn: Record<string, Record<string, number>>;
  priority: Record<string, Record<string, number>>;
  astrologyIncluded: Record<string, Record<string, number>>;
}

const WEIGHTS: WeightConfig = {
  namingFor: {
    boy: { discover: 1, personalize: 2, complete: 1 },
    girl: { discover: 1, personalize: 2, complete: 1 },
    twins: { discover: 0, personalize: 2, complete: 3 },
  },
  babyBorn: {
    yes: { discover: 1, personalize: 2, complete: 3 },
    expected: { discover: 2, personalize: 2, complete: 1 },
  },
  priority: {
    browse: { discover: 5, personalize: 1, complete: 0 },
    personalized: { discover: 1, personalize: 5, complete: 2 },
    complete: { discover: 0, personalize: 2, complete: 5 },
  },
  astrologyIncluded: {
    yes: { discover: 0, personalize: 2, complete: 5 },
    no: { discover: 3, personalize: 2, complete: 0 },
  },
};

const REASONS: Record<string, Record<string, string>> = {
  namingFor: {
    twins: 'Twin naming benefits from curated expert guidance',
    boy: 'Gender-specific name curation available',
    girl: 'Gender-specific name curation available',
  },
  babyBorn: {
    yes: 'Born babies benefit from Kundali-based naming',
    expected: 'Plenty of time to explore name options',
  },
  priority: {
    browse: 'You want to explore a wide range of names',
    personalized: 'You want curated, personalized suggestions',
    complete: 'You want complete Vedic guidance and consultation',
  },
  astrologyIncluded: {
    yes: 'Astrology alignment is important to you',
    no: 'You prefer names based on meaning and preference',
  },
};

const PACKAGES = ['discover', 'personalize', 'complete'] as const;

export function calculateRecommendation(answers: AssessmentAnswers): RecommendationResult {
  const scores: Record<string, { score: number; reasons: string[] }> = {
    discover: { score: 0, reasons: [] },
    personalize: { score: 0, reasons: [] },
    complete: { score: 0, reasons: [] },
  };

  const dimensions: (keyof WeightConfig)[] = ['namingFor', 'babyBorn', 'priority', 'astrologyIncluded'];

  for (const dimension of dimensions) {
    const answerKey = dimension === 'namingFor' ? answers.namingFor
      : dimension === 'babyBorn' ? answers.babyBorn
      : dimension === 'priority' ? answers.priority
      : answers.astrologyIncluded;

    const weights = WEIGHTS[dimension][answerKey];
    const reason = REASONS[dimension][answerKey];

    for (const pkg of PACKAGES) {
      scores[pkg].score += weights[pkg];
      if (weights[pkg] >= 2 && reason) {
        scores[pkg].reasons.push(reason);
      }
    }
  }

  const packageScores: PackageScore[] = PACKAGES.map((slug) => ({
    slug,
    score: scores[slug].score,
    reasons: [...new Set(scores[slug].reasons)],
  })).sort((a, b) => b.score - a.score);

  const topScore = packageScores[0].score;
  const totalScore = packageScores.reduce((sum, p) => sum + p.score, 0);
  const confidence = totalScore > 0 ? Math.round((topScore / totalScore) * 100) : 50;

  return {
    recommendedPackage: packageScores[0].slug,
    scores: packageScores,
    confidence,
  };
}
