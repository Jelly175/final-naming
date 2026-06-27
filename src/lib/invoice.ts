import { generateInvoiceNumber } from './constants';

interface InvoiceData {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  packageName: string;
  addons: { name: string; price: number }[];
  subtotal: number;
  total: number;
  date: string;
}

export function generateInvoiceHTML(data: InvoiceData): string {
  const invoiceNumber = generateInvoiceNumber();
  const addonRows = data.addons
    .map(
      (a) =>
        `<tr><td style="padding: 8px 0; color: #62656D;">${a.name}</td><td style="text-align: right; color: #24344E;">₹${(a.price / 100).toLocaleString('en-IN')}</td></tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Invoice ${invoiceNumber}</title></head>
<body style="font-family: 'Manrope', Arial, sans-serif; background: #FBF8F3; padding: 40px;">
  <div style="max-width: 600px; margin: 0 auto; background: #FFFCF8; border-radius: 16px; padding: 40px; border: 1px solid #E8DED2;">
    <div style="display: flex; justify-content: space-between; margin-bottom: 32px;">
      <div>
        <h1 style="font-family: 'Playfair Display', Georgia, serif; color: #24344E; margin: 0; font-size: 28px;">FindBabyNames</h1>
        <p style="color: #62656D; margin: 4px 0 0; font-size: 14px;">findbabynames.online</p>
      </div>
      <div style="text-align: right;">
        <p style="color: #62656D; margin: 0; font-size: 14px;">Invoice</p>
        <p style="color: #24344E; margin: 4px 0 0; font-weight: 600;">${invoiceNumber}</p>
        <p style="color: #62656D; margin: 4px 0 0; font-size: 14px;">${data.date}</p>
      </div>
    </div>
    <div style="margin-bottom: 24px;">
      <p style="color: #62656D; margin: 0 0 4px; font-size: 14px;">Bill To</p>
      <p style="color: #24344E; margin: 0; font-weight: 600;">${data.customerName}</p>
      <p style="color: #62656D; margin: 4px 0 0; font-size: 14px;">${data.customerEmail}</p>
    </div>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      <thead>
        <tr style="border-bottom: 2px solid #E8DED2;">
          <th style="text-align: left; padding: 12px 0; color: #24344E;">Description</th>
          <th style="text-align: right; padding: 12px 0; color: #24344E;">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding: 8px 0; color: #62656D;">${data.packageName}</td><td style="text-align: right; color: #24344E;">₹${(data.subtotal / 100).toLocaleString('en-IN')}</td></tr>
        ${addonRows}
      </tbody>
    </table>
    <div style="border-top: 2px solid #E8DED2; padding-top: 16px; text-align: right;">
      <p style="color: #24344E; font-size: 20px; font-weight: 600; margin: 0;">Total: ₹${(data.total / 100).toLocaleString('en-IN')}</p>
    </div>
    <p style="color: #62656D; font-size: 12px; margin-top: 32px; text-align: center;">Order Reference: ${data.orderNumber}</p>
  </div>
</body>
</html>`;
}

export async function saveInvoice(orderId: number, html: string): Promise<string> {
  const invoiceNumber = generateInvoiceNumber();
  const filePath = `uploads/invoices/${invoiceNumber}.html`;

  const fs = await import('fs/promises');
  const path = await import('path');

  const dir = path.join(process.cwd(), 'uploads/invoices');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(process.cwd(), filePath), html);

  const { query } = await import('./db');
  await query(
    `INSERT INTO invoices (order_id, invoice_number, file_path, amount_paise) VALUES (?, ?, ?, 0)`,
    [orderId, invoiceNumber, filePath]
  );

  return invoiceNumber;
}
