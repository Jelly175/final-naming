import { NextRequest, NextResponse } from 'next/server';
import { query, queryOne } from '@/lib/db';
import { hashPassword, createToken, setAuthCookie } from '@/lib/auth';
import { z } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = registerSchema.parse(body);

    const existing = await queryOne<{ id: number }>(
      'SELECT id FROM users WHERE email = ?',
      [data.email]
    );
    if (existing) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
    }

    const passwordHash = await hashPassword(data.password);
    const result = await query<{ insertId: number }>(
      'INSERT INTO users (email, password_hash, name, phone) VALUES (?, ?, ?, ?)',
      [data.email, passwordHash, data.name, data.phone || null]
    );
    const userId = (result as unknown as { insertId: number }).insertId;

    const token = await createToken({ userId, email: data.email, role: 'customer' });
    await setAuthCookie(token);

    return NextResponse.json({ success: true, user: { id: userId, email: data.email, name: data.name } });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input', details: err.issues }, { status: 400 });
    }
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
