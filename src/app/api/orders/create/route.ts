import { NextRequest, NextResponse } from 'next/server';
import { query, queryOne } from '@/lib/db';
import { createRazorpayOrder } from '@/lib/razorpay';
import { generateOrderNumber, getDeliveryDate } from '@/lib/constants';
import { calculateRecommendation } from '@/lib/recommendation';
import { z } from 'zod';
import type { AssessmentAnswers } from '@/types';

const orderSchema = z.object({
  sessionId: z.string(),
  packageSlug: z.string(),
  addonSlugs: z.array(z.string()).default([]),
  customer: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(10),
  }),
  answers: z.object({
    namingFor: z.enum(['boy', 'girl', 'twins']).optional(),
    babyBorn: z.enum(['yes', 'expected']).optional(),
    priority: z.enum(['browse', 'personalized', 'complete']).optional(),
    astrologyIncluded: z.enum(['yes', 'no']).optional(),
  }),
  recommendation: z.object({
    recommendedPackage: z.string(),
    scores: z.array(z.object({ slug: z.string(), score: z.number(), reasons: z.array(z.string()) })),
    confidence: z.number(),
  }).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = orderSchema.parse(body);

    const pkg = await queryOne<{ id: number; price_paise: number; name: string }>(
      'SELECT id, price_paise, name FROM packages WHERE slug = ? AND is_active = TRUE',
      [data.packageSlug]
    );
    if (!pkg) {
      return NextResponse.json({ error: 'Package not found' }, { status: 404 });
    }

    let addonsTotal = 0;
    const addonRecords: { id: number; price_paise: number }[] = [];
    for (const slug of data.addonSlugs) {
      const addon = await queryOne<{ id: number; price_paise: number }>(
        'SELECT id, price_paise FROM addons WHERE slug = ? AND is_active = TRUE',
        [slug]
      );
      if (addon) {
        addonsTotal += addon.price_paise;
        addonRecords.push(addon);
      }
    }

    const totalPaise = pkg.price_paise + addonsTotal;
    const orderNumber = generateOrderNumber();

    let assessmentId: number | null = null;
    if (data.answers.namingFor) {
      const answers = data.answers as AssessmentAnswers;
      const rec = data.recommendation || calculateRecommendation(answers);
      const assessmentResult = await query<{ insertId: number }>(
        `INSERT INTO assessment_answers (session_id, naming_for, baby_born, priority, astrology_included, recommended_package_slug, recommendation_score)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          data.sessionId,
          answers.namingFor,
          answers.babyBorn,
          answers.priority,
          answers.astrologyIncluded,
          rec.recommendedPackage,
          JSON.stringify(rec.scores),
        ]
      );
      assessmentId = (assessmentResult as unknown as { insertId: number }).insertId;
    }

    const deliveryDate = getDeliveryDate(data.packageSlug);

    const orderResult = await query<{ insertId: number }>(
      `INSERT INTO orders (order_number, assessment_id, package_id, customer_name, customer_email, customer_phone, subtotal_paise, total_paise, delivery_expected_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        assessmentId,
        pkg.id,
        data.customer.name,
        data.customer.email,
        data.customer.phone,
        totalPaise,
        totalPaise,
        deliveryDate.toISOString().split('T')[0],
      ]
    );
    const orderId = (orderResult as unknown as { insertId: number }).insertId;

    for (const addon of addonRecords) {
      await query(
        'INSERT INTO order_addons (order_id, addon_id, price_paise) VALUES (?, ?, ?)',
        [orderId, addon.id, addon.price_paise]
      );
    }

    const razorpayOrder = await createRazorpayOrder(totalPaise, orderNumber);

    await query(
      `INSERT INTO payments (order_id, razorpay_order_id, amount_paise, status) VALUES (?, ?, ?, 'created')`,
      [orderId, razorpayOrder.id, totalPaise]
    );

    return NextResponse.json({
      orderId,
      orderNumber,
      packageName: pkg.name,
      amount: totalPaise,
      razorpayOrderId: razorpayOrder.id,
    });
  } catch (err) {
    console.error('Order creation error:', err);
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input', details: err.issues }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
