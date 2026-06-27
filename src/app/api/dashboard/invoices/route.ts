import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';

export async function GET() {
  const auth = await getAuthUser();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const invoices = await query<{
    invoice_number: string; order_number: string; amount_paise: number; created_at: string;
  }[]>(
    `SELECT i.invoice_number, o.order_number, i.amount_paise, i.created_at
     FROM invoices i JOIN orders o ON i.order_id = o.id
     WHERE o.customer_email = (SELECT email FROM users WHERE id = ?)
     ORDER BY i.created_at DESC`,
    [auth.userId]
  );

  return NextResponse.json({ invoices });
}
