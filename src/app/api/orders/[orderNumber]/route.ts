import { NextRequest, NextResponse } from 'next/server';
import { queryOne } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ orderNumber: string }> }
) {
  const { orderNumber } = await params;

  const order = await queryOne<{
    order_number: string;
    package_name: string;
    total_paise: number;
    delivery_expected_at: string;
    status: string;
  }>(
    `SELECT o.order_number, p.name as package_name, o.total_paise, o.delivery_expected_at, o.status
     FROM orders o
     JOIN packages p ON o.package_id = p.id
     WHERE o.order_number = ?`,
    [orderNumber]
  );

  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }

  return NextResponse.json({ order });
}
