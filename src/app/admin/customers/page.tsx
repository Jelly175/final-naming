'use client';

import { Card } from '@/components/ui/Card';

export default function AdminCustomersPage() {
  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">Customers</h1>
      <Card><p className="text-body text-sm text-center py-8">Customer data is linked to orders. View customer details from the Orders page.</p></Card>
    </div>
  );
}
