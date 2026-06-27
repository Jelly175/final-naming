import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { generateTicketNumber } from '@/lib/constants';
import { z } from 'zod';

const schema = z.object({
  subject: z.string().min(3),
  message: z.string().min(10),
});

export async function POST(request: NextRequest) {
  const auth = await getAuthUser();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const data = schema.parse(body);
    const ticketNumber = generateTicketNumber();

    await query(
      `INSERT INTO support_tickets (ticket_number, user_id, subject, message) VALUES (?, ?, ?, ?)`,
      [ticketNumber, auth.userId, data.subject, data.message]
    );

    return NextResponse.json({ success: true, ticketNumber });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to create ticket' }, { status: 500 });
  }
}
