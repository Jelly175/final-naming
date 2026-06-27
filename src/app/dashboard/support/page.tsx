'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

export default function SupportPage() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/dashboard/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.add('Support ticket created!', 'success');
      setForm({ subject: '', message: '' });
    } catch (err) {
      toast.add(err instanceof Error ? err.message : 'Failed to submit', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-heading text-primary mb-6">Support</h1>
      <Card className="max-w-lg">
        <p className="text-body text-sm mb-6">Need help? Send us a message and we&apos;ll get back to you within 24 hours.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-primary mb-1.5">Message</label>
            <textarea
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-primary placeholder:text-body/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent min-h-[120px] resize-y"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </div>
          <Button type="submit" isLoading={loading}>Submit Ticket</Button>
        </form>
      </Card>
    </div>
  );
}
