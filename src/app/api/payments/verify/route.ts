import { NextRequest, NextResponse } from 'next/server';
import { query, queryOne } from '@/lib/db';
import { verifyPaymentSignature } from '@/lib/razorpay';
import { sendEmail, orderConfirmationEmail, adminNotificationEmail } from '@/lib/resend';
import { sendWhatsApp, orderConfirmationWhatsApp } from '@/lib/whatsapp';
import { generateInvoiceHTML, saveInvoice } from '@/lib/invoice';
import { formatPrice, formatDate } from '@/lib/constants';
import { z } from 'zod';

const verifySchema = z.object({
  orderId: z.number(),
  razorpayOrderId: z.string(),
  razorpayPaymentId: z.string(),
  razorpaySignature: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = verifySchema.parse(body);

    const isValid = verifyPaymentSignature(
      data.razorpayOrderId,
      data.razorpayPaymentId,
      data.razorpaySignature
    );

    if (!isValid) {
      return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 });
    }

    await query(
      `UPDATE payments SET razorpay_payment_id = ?, razorpay_signature = ?, status = 'captured', paid_at = NOW()
       WHERE order_id = ? AND razorpay_order_id = ?`,
      [data.razorpayPaymentId, data.razorpaySignature, data.orderId, data.razorpayOrderId]
    );

    await query(
      `UPDATE orders SET status = 'paid' WHERE id = ?`,
      [data.orderId]
    );

    const order = await queryOne<{
      id: number;
      order_number: string;
      customer_name: string;
      customer_email: string;
      customer_phone: string;
      total_paise: number;
      delivery_expected_at: string;
      package_name: string;
    }>(
      `SELECT o.id, o.order_number, o.customer_name, o.customer_email, o.customer_phone,
              o.total_paise, o.delivery_expected_at, p.name as package_name
       FROM orders o JOIN packages p ON o.package_id = p.id WHERE o.id = ?`,
      [data.orderId]
    );

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const addons = await query<{ name: string; price_paise: number }[]>(
      `SELECT a.name, oa.price_paise FROM order_addons oa JOIN addons a ON oa.addon_id = a.id WHERE oa.order_id = ?`,
      [data.orderId]
    );

    await query(
      `INSERT INTO reports (order_id, title, status) VALUES (?, ?, 'pending')`,
      [data.orderId, `${order.package_name} Name Report`]
    );

    const invoiceHtml = generateInvoiceHTML({
      orderNumber: order.order_number,
      customerName: order.customer_name,
      customerEmail: order.customer_email,
      packageName: order.package_name,
      addons: addons.map((a) => ({ name: a.name, price: a.price_paise })),
      subtotal: order.total_paise,
      total: order.total_paise,
      date: formatDate(new Date()),
    });
    await saveInvoice(data.orderId, invoiceHtml);

    const totalFormatted = formatPrice(order.total_paise);
    const deliveryFormatted = formatDate(order.delivery_expected_at);

    await sendEmail({
      to: order.customer_email,
      subject: `Order Confirmed — ${order.order_number}`,
      html: orderConfirmationEmail(order.customer_name, order.order_number, order.package_name, totalFormatted, deliveryFormatted),
      template: 'order_confirmation',
      orderId: data.orderId,
    });

    await sendWhatsApp({
      to: order.customer_phone,
      message: orderConfirmationWhatsApp(order.customer_name, order.order_number, order.package_name, deliveryFormatted),
      templateName: 'order_confirmation',
      orderId: data.orderId,
    });

    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      await sendEmail({
        to: adminEmail,
        subject: `New Order: ${order.order_number}`,
        html: adminNotificationEmail(order.order_number, order.customer_name, order.package_name, totalFormatted),
        template: 'admin_notification',
        orderId: data.orderId,
      });
    }

    return NextResponse.json({ success: true, orderNumber: order.order_number });
  } catch (err) {
    console.error('Payment verification error:', err);
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Payment verification failed' }, { status: 500 });
  }
}
