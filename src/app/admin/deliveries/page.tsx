'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Loader } from '@/components/ui/Loader';
import { formatDate } from '@/lib/constants';

interface Delivery {
  id: number;
  order_number: string;
  customer_name: string;
  package_name: string;
  status: string;
  delivery_expected_at: string;
}

export default function AdminDeliveriesPage() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/orders?status=paid')
      .then((res) => res.json())
      .then((d) => { if (d) setDeliveries(d.orders); setLoading(false); });
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">Pending Deliveries</h1>
      {deliveries.length === 0 ? (
        <Card><p className="text-body text-sm text-center py-8">No pending deliveries.</p></Card>
      ) : (
        <div className="space-y-3">
          {deliveries.map((d) => (
            <Card key={d.id} padding="md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-primary">{d.order_number}</p>
                  <p className="text-sm text-body">{d.customer_name} · {d.package_name}</p>
                </div>
                <div className="text-right">
                  <Badge variant="accent">{d.status}</Badge>
                  <p className="text-xs text-body mt-1">Due: {formatDate(d.delivery_expected_at)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
