import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (email === 'admin@jumanji.ru' && password === 'admin123456') {
      const response = NextResponse.json({
        success: true,
        user: { email: 'admin@jumanji.ru', role: 'ADMIN' }
      });

      // Set cookie
      response.cookies.set('jumanji_session', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24, // 1 day
        path: '/'
      });

      return response;
    }

    return NextResponse.json(
      { success: false, error: 'Неверный адрес почты или пароль' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Ошибка сервера' },
      { status: 500 }
    );
  }
}
