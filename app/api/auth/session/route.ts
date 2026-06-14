import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const session = req.cookies.get('jumanji_session');

  if (session && session.value === 'true') {
    return NextResponse.json({
      authenticated: true,
      user: { email: 'admin@jumanji.ru', role: 'ADMIN' }
    });
  }

  return NextResponse.json({ authenticated: false, user: null });
}
