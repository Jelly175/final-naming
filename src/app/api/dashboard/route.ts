import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';

export async function GET() {
  const auth = await getAuthUser();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await query<{ name: string; email: string }[]>(
    'SELECT name, email FROM users WHERE id = ?',
    [auth.userId]
  );

  const orders = await query<{
    order_number: string; package_name: string; status: string; total_paise: number; created_at: string;
  }[]>(
    `SELECT o.order_number, p.name as package_name, o.status, o.total_paise, o.created_at
     FROM orders o JOIN packages p ON o.package_id = p.id
     WHERE o.customer_email = (SELECT email FROM users WHERE id = ?)
     ORDER BY o.created_at DESC`,
    [auth.userId]
  );

  const reports = await query<{ title: string; status: string }[]>(
    `SELECT r.title, r.status FROM reports r
     JOIN orders o ON r.order_id = o.id
     WHERE o.customer_email = (SELECT email FROM users WHERE id = ?)`,
    [auth.userId]
  );

  return NextResponse.json({
    user: user[0],
    orders,
    reports,
  });
}
