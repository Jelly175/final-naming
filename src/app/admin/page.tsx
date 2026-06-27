'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';
import { formatPrice } from '@/lib/constants';
import { ShoppingBag, CreditCard, Users, Clock } from 'lucide-react';

interface Stats {
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  pendingDeliveries: number;
  recentOrders: { order_number: string; customer_name: string; package_name: string; status: string; total_paise: number }[];
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => {
        if (res.status === 401 || res.status === 403) { router.push('/login'); return null; }
        return res.json();
      })
      .then((d) => { if (d) setStats(d); setLoading(false); });
  }, [router]);

  if (loading) return <Loader />;
  if (!stats) return null;

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-8">Admin Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: ShoppingBag, label: 'Total Orders', value: stats.totalOrders },
          { icon: CreditCard, label: 'Revenue', value: formatPrice(stats.totalRevenue) },
          { icon: Users, label: 'Customers', value: stats.totalCustomers },
          { icon: Clock, label: 'Pending', value: stats.pendingDeliveries },
        ].map((s) => (
          <Card key={s.label} padding="md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <s.icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xl font-heading text-primary">{s.value}</p>
                <p className="text-xs text-body">{s.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="font-heading text-lg text-primary mb-4">Recent Orders</h2>
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-body font-medium">Order</th>
                <th className="text-left p-4 text-body font-medium">Customer</th>
                <th className="text-left p-4 text-body font-medium">Package</th>
                <th className="text-left p-4 text-body font-medium">Status</th>
                <th className="text-right p-4 text-body font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr key={order.order_number} className="border-b border-border/50 hover:bg-background/50">
                  <td className="p-4 font-medium text-primary">{order.order_number}</td>
                  <td className="p-4 text-body">{order.customer_name}</td>
                  <td className="p-4 text-body">{order.package_name}</td>
                  <td className="p-4"><span className="px-2 py-0.5 rounded-full text-xs bg-accent/10 text-accent">{order.status}</span></td>
                  <td className="p-4 text-right font-medium text-primary">{formatPrice(order.total_paise)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
