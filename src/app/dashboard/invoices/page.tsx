'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';
import { formatPrice, formatDate } from '@/lib/constants';
import { Receipt } from 'lucide-react';

interface Invoice {
  invoice_number: string;
  order_number: string;
  amount_paise: number;
  created_at: string;
}

export default function InvoicesPage() {
  const router = useRouter();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/invoices')
      .then((res) => {
        if (res.status === 401) { router.push('/login'); return null; }
        return res.json();
      })
      .then((d) => { if (d) setInvoices(d.invoices); setLoading(false); });
  }, [router]);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">Invoices</h1>
      {invoices.length === 0 ? (
        <Card><p className="text-body text-sm text-center py-8">No invoices yet.</p></Card>
      ) : (
        <div className="space-y-3">
          {invoices.map((inv) => (
            <Card key={inv.invoice_number} padding="md">
              <div className="flex items-center gap-4">
                <Receipt className="w-5 h-5 text-accent" />
                <div className="flex-1">
                  <p className="font-semibold text-primary text-sm">{inv.invoice_number}</p>
                  <p className="text-xs text-body">Order: {inv.order_number} · {formatDate(inv.created_at)}</p>
                </div>
                <p className="font-semibold text-primary">{formatPrice(inv.amount_paise)}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
