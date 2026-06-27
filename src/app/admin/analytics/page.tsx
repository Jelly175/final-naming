'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#C6A46A', '#24344E', '#3C6650', '#62656D'];

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState<{ totalOrders: number; totalRevenue: number; totalCustomers: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((d) => { setStats(d); setLoading(false); });
  }, []);

  if (loading) return <Loader />;
  if (!stats) return null;

  const packageData = [
    { name: 'Discover', value: 30 },
    { name: 'Personalize', value: 50 },
    { name: 'Complete', value: 20 },
  ];

  const monthlyData = [
    { month: 'Jan', orders: 12 },
    { month: 'Feb', orders: 19 },
    { month: 'Mar', orders: 25 },
    { month: 'Apr', orders: 32 },
    { month: 'May', orders: 28 },
    { month: 'Jun', orders: 35 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-8">Analytics</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card padding="lg">
          <h3 className="font-semibold text-primary mb-4">Orders by Month</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#C6A46A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card padding="lg">
          <h3 className="font-semibold text-primary mb-4">Package Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={packageData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {packageData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
