import { query } from './db';

interface SendWhatsAppOptions {
  to: string;
  message: string;
  templateName?: string;
  userId?: number;
  orderId?: number;
}

export async function sendWhatsApp(options: SendWhatsAppOptions) {
  const { to, message, templateName, userId, orderId } = options;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

  const logResult = await query<{ insertId: number }>(
    `INSERT INTO whatsapp_logs (user_id, order_id, to_phone, message_type, template_name, status)
     VALUES (?, ?, ?, 'text', ?, 'pending')`,
    [userId || null, orderId || null, to, templateName || null]
  );
  const logId = (logResult as unknown as { insertId: number }).insertId;

  if (!phoneNumberId || !accessToken) {
    await query(
      `UPDATE whatsapp_logs SET status = 'failed', error_message = 'WhatsApp not configured' WHERE id = ?`,
      [logId]
    );
    return { success: false, error: 'WhatsApp not configured' };
  }

  try {
    const formattedPhone = to.replace(/[^0-9]/g, '');
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: formattedPhone,
          type: 'text',
          text: { body: message },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'WhatsApp API error');
    }

    await query(
      `UPDATE whatsapp_logs SET status = 'sent', message_id = ?, sent_at = NOW() WHERE id = ?`,
      [data.messages?.[0]?.id || null, logId]
    );

    return { success: true, messageId: data.messages?.[0]?.id };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error';
    await query(
      `UPDATE whatsapp_logs SET status = 'failed', error_message = ? WHERE id = ?`,
      [errorMessage, logId]
    );
    return { success: false, error: errorMessage };
  }
}

export function orderConfirmationWhatsApp(
  customerName: string,
  orderNumber: string,
  packageName: string,
  deliveryDate: string
): string {
  return `🎉 Thank you, ${customerName}!

Your FindBabyNames order is confirmed.

📋 Order: ${orderNumber}
📦 Package: ${packageName}
📅 Expected Delivery: ${deliveryDate}

We'll notify you when your personalized name report is ready.

Need help? Reply to this message.`;
}
