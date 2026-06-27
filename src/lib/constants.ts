export const SITE_CONFIG = {
  name: 'FindBabyNames',
  domain: 'https://findbabynames.online',
  tagline: 'Find the One Name Your Child Will Carry Forever',
  description: 'Personalized baby naming recommendations based on tradition, meaning and your family\'s preferences.',
  email: 'hello@findbabynames.online',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
};

export const COLORS = {
  background: '#FBF8F3',
  card: '#FFFCF8',
  primary: '#24344E',
  accent: '#C6A46A',
  body: '#62656D',
  border: '#E8DED2',
  success: '#3C6650',
};

export const LOADING_MESSAGES = [
  'Checking your preferences...',
  'Matching traditions...',
  'Preparing recommendation...',
];

export const DELIVERY_TIMELINES: Record<string, number> = {
  discover: 1,
  personalize: 2,
  complete: 3,
};

export function formatPrice(paise: number): string {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

export function generateOrderNumber(): string {
  const date = new Date();
  const prefix = 'FBN';
  const dateStr = date.toISOString().slice(2, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}${dateStr}${random}`;
}

export function generateInvoiceNumber(): string {
  const date = new Date();
  const prefix = 'INV';
  const dateStr = date.toISOString().slice(2, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `${prefix}${dateStr}${random}`;
}

export function generateTicketNumber(): string {
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TKT${random}`;
}

export function getDeliveryDate(packageSlug: string): Date {
  const days = DELIVERY_TIMELINES[packageSlug] || 2;
  const date = new Date();
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0) added++;
  }
  return date;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
