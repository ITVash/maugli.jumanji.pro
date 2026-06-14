import { NextRequest, NextResponse } from 'next/server';
import { getDb, saveDb, Booking } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const session = req.cookies.get('jumanji_session');
    if (!session || session.value !== 'true') {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 });
    }

    const db = getDb();
    // Sort by newest bookings first
    const sortedBookings = [...db.bookings].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return NextResponse.json(sortedBookings);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = getDb();

    if (!body.name || !body.phone || !body.date) {
      return NextResponse.json({ error: 'Заполните обязательные поля: имя, телефон, дата' }, { status: 400 });
    }

    const newBooking: Booking = {
      id: 'b_' + Date.now(),
      name: body.name,
      phone: body.phone,
      eventType: body.eventType || 'Общий визит / праздник',
      date: body.date,
      comment: body.comment || '',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    db.bookings.unshift(newBooking);
    saveDb(db);

    return NextResponse.json({ success: true, booking: newBooking }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = req.cookies.get('jumanji_session');
    if (!session || session.value !== 'true') {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 });
    }

    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'Не указан ID или статус' }, { status: 400 });
    }

    const db = getDb();
    const index = db.bookings.findIndex((b) => b.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Бронирование не найдено' }, { status: 404 });
    }

    db.bookings[index].status = status;
    saveDb(db);

    return NextResponse.json(db.bookings[index]);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = req.cookies.get('jumanji_session');
    if (!session || session.value !== 'true') {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID не указан' }, { status: 400 });
    }

    const db = getDb();
    db.bookings = db.bookings.filter((b) => b.id !== id);

    saveDb(db);
    return NextResponse.json({ success: true, message: 'Бронирование удалено' });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
