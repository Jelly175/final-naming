import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  const auth = await getAuthUser();
  if (!auth || auth.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  let sql = `
    SELECT o.id, o.order_number, o.customer_name, o.customer_email, o.customer_phone,
           p.name as package_name, o.status, o.total_paise, o.created_at
    FROM orders o JOIN packages p ON o.package_id = p.id WHERE 1=1`;
  const params: string[] = [];

  if (search) {
    sql += ` AND (o.order_number LIKE ? OR o.customer_name LIKE ? OR o.customer_email LIKE ?)`;
    const term = `%${search}%`;
    params.push(term, term, term);
  }
  if (status) {
    sql += ` AND o.status = ?`;
    params.push(status);
  }
  sql += ` ORDER BY o.created_at DESC LIMIT 50`;

  const orders = await query(sql, params);
  return NextResponse.json({ orders });
}
