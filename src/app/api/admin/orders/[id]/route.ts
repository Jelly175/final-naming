import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { z } from 'zod';

const schema = z.object({
  status: z.enum(['pending', 'paid', 'processing', 'delivered', 'cancelled']),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await getAuthUser();
  if (!auth || auth.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const data = schema.parse(body);

    await query('UPDATE orders SET status = ? WHERE id = ?', [data.status, id]);

    if (data.status === 'delivered') {
      await query(
        `UPDATE reports SET status = 'delivered', delivered_at = NOW() WHERE order_id = ?`,
        [id]
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Update failed' }, { status: 500 });
  }
}
