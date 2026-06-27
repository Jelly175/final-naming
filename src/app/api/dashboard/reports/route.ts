import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';

export async function GET() {
  const auth = await getAuthUser();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const reports = await query<{
    id: number; title: string; status: string; order_number: string; delivered_at: string | null;
  }[]>(
    `SELECT r.id, r.title, r.status, o.order_number, r.delivered_at
     FROM reports r JOIN orders o ON r.order_id = o.id
     WHERE o.customer_email = (SELECT email FROM users WHERE id = ?)
     ORDER BY r.created_at DESC`,
    [auth.userId]
  );

  return NextResponse.json({ reports });
}
