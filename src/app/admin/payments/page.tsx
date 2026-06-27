'use client';

import { Card } from '@/components/ui/Card';

export default function AdminPaymentsPage() {
  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">Payments</h1>
      <Card><p className="text-body text-sm text-center py-8">Payment records are managed through the Orders page. View individual order payment details from there.</p></Card>
    </div>
  );
}
