import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';

export async function GET() {
  const auth = await getAuthUser();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const orders = await query<{
    order_number: string; package_name: string; status: string; total_paise: number;
    delivery_expected_at: string; created_at: string;
  }[]>(
    `SELECT o.order_number, p.name as package_name, o.status, o.total_paise, o.delivery_expected_at, o.created_at
     FROM orders o JOIN packages p ON o.package_id = p.id
     WHERE o.customer_email = (SELECT email FROM users WHERE id = ?)
     ORDER BY o.created_at DESC`,
    [auth.userId]
  );

  return NextResponse.json({ orders });
}
