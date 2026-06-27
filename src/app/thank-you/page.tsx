'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Loader } from '@/components/ui/Loader';
import { CheckCircle, MessageCircle, Download } from 'lucide-react';
import { SITE_CONFIG, formatDate } from '@/lib/constants';
import { motion } from 'framer-motion';

interface OrderDetails {
  order_number: string;
  package_name: string;
  total_paise: number;
  delivery_expected_at: string;
  status: string;
}

function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get('order');
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderNumber) {
      setLoading(false);
      return;
    }
    fetch(`/api/orders/${orderNumber}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.order) setOrder(data.order);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [orderNumber]);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-8"
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <h1 className="text-3xl font-heading text-primary mb-2">Thank You!</h1>
        <p className="text-body">Your order has been confirmed. We&apos;re already working on your report.</p>
      </motion.div>

      {order && (
        <Card className="mb-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-body">Order Number</span>
              <span className="font-semibold text-primary">{order.order_number}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-body">Package</span>
              <Badge variant="accent">{order.package_name}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-body">Status</span>
              <Badge variant="success">Confirmed</Badge>
            </div>
            {order.delivery_expected_at && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-body">Expected Delivery</span>
                <span className="font-semibold text-success">{formatDate(order.delivery_expected_at)}</span>
              </div>
            )}
          </div>
        </Card>
      )}

      <div className="space-y-3">
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi! I just placed order ${orderNumber || ''}.`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="accent" className="w-full bg-[#25D366] hover:bg-[#20BD5A]">
            <MessageCircle className="w-4 h-4 mr-2" />
            Get Updates on WhatsApp
          </Button>
        </a>
        <Link href="/login">
          <Button variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Access Your Dashboard
          </Button>
        </Link>
      </div>

      <div className="mt-8 p-4 rounded-xl bg-background border border-border">
        <h3 className="font-semibold text-primary text-sm mb-2">What happens next?</h3>
        <ol className="text-sm text-body space-y-2 list-decimal list-inside">
          <li>Our experts begin curating your personalized name report</li>
          <li>You&apos;ll receive email and WhatsApp updates on progress</li>
          <li>Your report will be available in your dashboard when ready</li>
        </ol>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <Suspense fallback={<Loader fullScreen />}>
          <ThankYouContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
