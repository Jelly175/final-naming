import { Resend } from 'resend';
import { query } from './db';
import { SITE_CONFIG } from './constants';

let resendInstance: Resend | null = null;

function getResend(): Resend {
  if (!resendInstance) {
    resendInstance = new Resend(process.env.RESEND_API_KEY || '');
  }
  return resendInstance;
}

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  template?: string;
  userId?: number;
  orderId?: number;
}

export async function sendEmail(options: SendEmailOptions) {
  const { to, subject, html, template, userId, orderId } = options;

  const logResult = await query<{ insertId: number }>(
    `INSERT INTO email_logs (user_id, order_id, to_email, subject, template, status)
     VALUES (?, ?, ?, ?, ?, 'pending')`,
    [userId || null, orderId || null, to, subject, template || null]
  );
  const logId = (logResult as unknown as { insertId: number }).insertId;

  try {
    const resend = getResend();
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || `FindBabyNames <${SITE_CONFIG.email}>`,
      to,
      subject,
      html,
    });

    if (error) throw new Error(error.message);

    await query(
      `UPDATE email_logs SET status = 'sent', resend_id = ?, sent_at = NOW() WHERE id = ?`,
      [data?.id || null, logId]
    );

    return { success: true, id: data?.id };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    await query(
      `UPDATE email_logs SET status = 'failed', error_message = ? WHERE id = ?`,
      [message, logId]
    );
    return { success: false, error: message };
  }
}

export function orderConfirmationEmail(
  customerName: string,
  orderNumber: string,
  packageName: string,
  total: string,
  deliveryDate: string
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: 'Manrope', Arial, sans-serif; background: #FBF8F3; padding: 40px 20px;">
      <div style="max-width: 560px; margin: 0 auto; background: #FFFCF8; border-radius: 16px; padding: 40px; border: 1px solid #E8DED2;">
        <h1 style="font-family: 'Playfair Display', Georgia, serif; color: #24344E; font-size: 24px; margin: 0 0 8px;">Thank You, ${customerName}</h1>
        <p style="color: #62656D; margin: 0 0 24px;">Your order has been confirmed.</p>
        <div style="background: #FBF8F3; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
          <p style="margin: 0 0 8px; color: #62656D; font-size: 14px;">Order Number</p>
          <p style="margin: 0; color: #24344E; font-size: 18px; font-weight: 600;">${orderNumber}</p>
        </div>
        <table style="width: 100%; margin-bottom: 24px;">
          <tr><td style="color: #62656D; padding: 8px 0;">Package</td><td style="color: #24344E; text-align: right; font-weight: 600;">${packageName}</td></tr>
          <tr><td style="color: #62656D; padding: 8px 0;">Total</td><td style="color: #24344E; text-align: right; font-weight: 600;">${total}</td></tr>
          <tr><td style="color: #62656D; padding: 8px 0;">Expected Delivery</td><td style="color: #3C6650; text-align: right; font-weight: 600;">${deliveryDate}</td></tr>
        </table>
        <p style="color: #62656D; font-size: 14px; margin: 0;">We'll notify you via WhatsApp when your report is ready.</p>
      </div>
    </body>
    </html>
  `;
}

export function adminNotificationEmail(orderNumber: string, customerName: string, packageName: string, total: string): string {
  return `
    <h2>New Order Received</h2>
    <p><strong>Order:</strong> ${orderNumber}</p>
    <p><strong>Customer:</strong> ${customerName}</p>
    <p><strong>Package:</strong> ${packageName}</p>
    <p><strong>Total:</strong> ${total}</p>
  `;
}
