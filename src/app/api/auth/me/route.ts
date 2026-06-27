import { NextResponse } from 'next/server';
import { getAuthUser, clearAuthCookie } from '@/lib/auth';
import { queryOne } from '@/lib/db';

export async function GET() {
  const auth = await getAuthUser();
  if (!auth) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const user = await queryOne<{ id: number; email: string; name: string; phone: string; role: string }>(
    'SELECT id, email, name, phone, role FROM users WHERE id = ?',
    [auth.userId]
  );

  return NextResponse.json({ user });
}

export async function DELETE() {
  await clearAuthCookie();
  return NextResponse.json({ success: true });
}
