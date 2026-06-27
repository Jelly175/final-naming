'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Loader } from '@/components/ui/Loader';
import { FileText } from 'lucide-react';

interface Report {
  id: number;
  title: string;
  status: string;
  order_number: string;
  delivered_at: string | null;
}

export default function ReportsPage() {
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/reports')
      .then((res) => {
        if (res.status === 401) { router.push('/login'); return null; }
        return res.json();
      })
      .then((d) => { if (d) setReports(d.reports); setLoading(false); });
  }, [router]);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">My Reports</h1>
      {reports.length === 0 ? (
        <Card><p className="text-body text-sm text-center py-8">No reports yet. They&apos;ll appear here once your order is processed.</p></Card>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <Card key={report.id} padding="md">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-primary text-sm">{report.title}</p>
                  <p className="text-xs text-body">Order: {report.order_number}</p>
                </div>
                <Badge variant={report.status === 'ready' ? 'success' : 'accent'}>{report.status}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
