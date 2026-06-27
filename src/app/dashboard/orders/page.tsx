'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Loader } from '@/components/ui/Loader';
import { formatPrice, formatDate } from '@/lib/constants';

interface Order {
  order_number: string;
  package_name: string;
  status: string;
  total_paise: number;
  delivery_expected_at: string;
  created_at: string;
}

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/orders')
      .then((res) => {
        if (res.status === 401) { router.push('/login'); return null; }
        return res.json();
      })
      .then((d) => { if (d) setOrders(d.orders); setLoading(false); });
  }, [router]);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">Order History</h1>
      {orders.length === 0 ? (
        <Card><p className="text-body text-sm text-center py-8">No orders yet.</p></Card>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Card key={order.order_number} padding="md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-primary">{order.order_number}</p>
                  <p className="text-sm text-body">{order.package_name}</p>
                  <p className="text-xs text-body mt-1">Ordered: {formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={order.status === 'delivered' ? 'success' : 'accent'}>{order.status}</Badge>
                  <p className="font-semibold text-primary">{formatPrice(order.total_paise)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
