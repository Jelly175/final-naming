import { NextRequest, NextResponse } from 'next/server';
import { calculateRecommendation } from '@/lib/recommendation';
import { z } from 'zod';

const schema = z.object({
  namingFor: z.enum(['boy', 'girl', 'twins']),
  babyBorn: z.enum(['yes', 'expected']),
  priority: z.enum(['browse', 'personalized', 'complete']),
  astrologyIncluded: z.enum(['yes', 'no']),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const answers = schema.parse(body);
    const recommendation = calculateRecommendation(answers);
    return NextResponse.json({ recommendation });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid answers' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Recommendation failed' }, { status: 500 });
  }
}
