'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAssessmentStore } from '@/store/assessment-store';
import { Navbar } from '@/components/layout/Navbar';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { useToast } from '@/components/ui/Toast';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const store = useAssessmentStore();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (!store.selectedPackage || !store.customerInfo.email) {
      router.push('/assessment');
    }
  }, [store, router]);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const handlePayment = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: store.sessionId,
          packageSlug: store.selectedPackage,
          addonSlugs: store.selectedAddons,
          customer: store.customerInfo,
          answers: store.answers,
          recommendation: store.recommendation,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create order');

      if (!scriptLoaded || !window.Razorpay) {
        toast.add('Payment gateway loading, please try again', 'error');
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: 'INR',
        name: 'FindBabyNames',
        description: `${data.packageName} Package`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: store.customerInfo.name,
          email: store.customerInfo.email,
          contact: store.customerInfo.phone,
        },
        theme: { color: '#24344E' },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          const verifyRes = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: data.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });

          const verifyData = await verifyRes.json();
          if (verifyRes.ok) {
            store.reset();
            router.push(`/thank-you?order=${data.orderNumber}`);
          } else {
            toast.add(verifyData.error || 'Payment verification failed', 'error');
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      rzp.open();
    } catch (err) {
      toast.add(err instanceof Error ? err.message : 'Something went wrong', 'error');
    } finally {
      setLoading(false);
    }
  }, [store, scriptLoaded, router, toast]);

  if (!store.selectedPackage) return <Loader fullScreen />;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-12">
        <div className="max-w-lg mx-auto px-4">
          <h1 className="text-2xl font-heading text-primary text-center mb-8">Secure Checkout</h1>

          <Card className="mb-6">
            <h3 className="font-semibold text-primary mb-4">Order Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-body">Package</span>
                <span className="text-primary font-medium capitalize">{store.selectedPackage}</span>
              </div>
              {store.selectedAddons.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-body">Add-ons</span>
                  <span className="text-primary font-medium">{store.selectedAddons.length} selected</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-body">Customer</span>
                <span className="text-primary font-medium">{store.customerInfo.name}</span>
              </div>
            </div>
          </Card>

          <Card className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <span className="text-accent text-lg">🔒</span>
              </div>
              <div>
                <p className="font-semibold text-primary text-sm">Secured by Razorpay</p>
                <p className="text-xs text-body">256-bit SSL encryption</p>
              </div>
            </div>
          </Card>

          <Button size="lg" className="w-full" onClick={handlePayment} isLoading={loading}>
            Pay Now
          </Button>

          <p className="text-xs text-body text-center mt-4">
            By proceeding, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </main>
    </>
  );
}
