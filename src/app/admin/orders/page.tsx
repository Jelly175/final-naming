'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Loader } from '@/components/ui/Loader';
import { formatPrice, formatDate } from '@/lib/constants';
import { Search } from 'lucide-react';

interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  package_name: string;
  status: string;
  total_paise: number;
  created_at: string;
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (statusFilter) params.set('status', statusFilter);

    fetch(`/api/admin/orders?${params}`)
      .then((res) => {
        if (res.status === 403) { router.push('/login'); return null; }
        return res.json();
      })
      .then((d) => { if (d) setOrders(d.orders); setLoading(false); });
  }, [router, search, statusFilter]);

  const updateStatus = async (orderId: number, status: string) => {
    await fetch(`/api/admin/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">Orders</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-body" />
          <Input
            placeholder="Search orders..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="px-4 py-3 rounded-xl border border-border bg-card text-primary text-sm"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="processing">Processing</option>
          <option value="delivered">Delivered</option>
        </select>
      </div>

      <div className="space-y-3">
        {orders.map((order) => (
          <Card key={order.id} padding="md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-primary">{order.order_number}</p>
                  <Badge variant="accent">{order.status}</Badge>
                </div>
                <p className="text-sm text-body">{order.customer_name} · {order.customer_email}</p>
                <p className="text-xs text-body">{order.package_name} · {formatDate(order.created_at)}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="font-semibold text-primary">{formatPrice(order.total_paise)}</p>
                <select
                  className="px-3 py-1.5 rounded-lg border border-border bg-card text-sm text-primary"
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="processing">Processing</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
