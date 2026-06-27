'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Loader } from '@/components/ui/Loader';
import { FileText, ShoppingBag, Download, Clock } from 'lucide-react';
import Link from 'next/link';
import { formatPrice, formatDate } from '@/lib/constants';

interface DashboardData {
  user: { name: string; email: string };
  orders: { order_number: string; package_name: string; status: string; total_paise: number; created_at: string }[];
  reports: { title: string; status: string }[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then((res) => {
        if (res.status === 401) { router.push('/login'); return null; }
        return res.json();
      })
      .then((d) => { if (d) setData(d); setLoading(false); })
      .catch(() => { setLoading(false); router.push('/login'); });
  }, [router]);

  if (loading) return <Loader />;
  if (!data) return null;

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-1">Welcome, {data.user.name}</h1>
      <p className="text-body text-sm mb-8">{data.user.email}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: ShoppingBag, label: 'Orders', value: data.orders.length },
          { icon: FileText, label: 'Reports', value: data.reports.length },
          { icon: Download, label: 'Downloads', value: 0 },
          { icon: Clock, label: 'Pending', value: data.reports.filter((r) => r.status === 'pending').length },
        ].map((stat) => (
          <Card key={stat.label} padding="md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-heading text-primary">{stat.value}</p>
                <p className="text-xs text-body">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="font-heading text-lg text-primary mb-4">Recent Orders</h2>
      {data.orders.length === 0 ? (
        <Card>
          <p className="text-body text-sm text-center py-8">
            No orders yet.{' '}
            <Link href="/assessment" className="text-accent font-semibold hover:underline">
              Take the assessment
            </Link>
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {data.orders.slice(0, 5).map((order) => (
            <Card key={order.order_number} padding="md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-primary text-sm">{order.order_number}</p>
                  <p className="text-xs text-body">{order.package_name} · {formatDate(order.created_at)}</p>
                </div>
                <div className="text-right">
                  <Badge variant={order.status === 'delivered' ? 'success' : 'accent'}>{order.status}</Badge>
                  <p className="text-sm font-medium text-primary mt-1">{formatPrice(order.total_paise)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
