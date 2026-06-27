import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';

async function requireAdmin() {
  const auth = await getAuthUser();
  if (!auth || auth.role !== 'admin') return null;
  return auth;
}

export async function GET() {
  const auth = await requireAdmin();
  if (!auth) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const [orderStats] = await query<{ count: number; revenue: number }[]>(
    `SELECT COUNT(*) as count, COALESCE(SUM(total_paise), 0) as revenue FROM orders WHERE status IN ('paid', 'processing', 'delivered')`
  );

  const [customerStats] = await query<{ count: number }[]>(
    `SELECT COUNT(DISTINCT customer_email) as count FROM orders`
  );

  const [pendingStats] = await query<{ count: number }[]>(
    `SELECT COUNT(*) as count FROM orders WHERE status IN ('paid', 'processing')`
  );

  const recentOrders = await query<{
    order_number: string; customer_name: string; package_name: string; status: string; total_paise: number;
  }[]>(
    `SELECT o.order_number, o.customer_name, p.name as package_name, o.status, o.total_paise
     FROM orders o JOIN packages p ON o.package_id = p.id
     ORDER BY o.created_at DESC LIMIT 10`
  );

  return NextResponse.json({
    totalOrders: orderStats.count,
    totalRevenue: orderStats.revenue,
    totalCustomers: customerStats.count,
    pendingDeliveries: pendingStats.count,
    recentOrders,
  });
}
