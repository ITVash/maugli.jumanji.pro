import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Успешный выход' });
  
  response.cookies.delete('jumanji_session');
  
  return response;
}
