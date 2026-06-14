import { NextRequest, NextResponse } from 'next/server';
import { getDb, saveDb, Review } from '@/lib/db';
import { prisma } from "@/lib/prisma"

export async function GET() {
	/* try {
    const db = getDb();
    return NextResponse.json(db.reviews);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  } */
	try {
		const reviews = await prisma.review.findFirst()
		return NextResponse.json(reviews)
	} catch (error) {
		return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
	}
}

export async function POST(req: NextRequest) {
  try {
    // Anyone can add reviews, or we can make it public! Let's allow public submission of reviews (very modern!) or admin-only depending on setting. Supporting public submission makes the site extremely lively!
    const body = await req.json();
    const db = getDb();

    const newReview: Review = {
      id: 'r_' + Date.now(),
      name: body.name || 'Анонимный гость',
      avatar: body.avatar || '👶',
      rating: Number(body.rating) || 5,
      text: body.text || 'Отличный развлекательный центр!',
    };

    db.reviews.unshift(newReview); // Put newest reviews first
    saveDb(db);

    return NextResponse.json(newReview, { status: 201 });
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
    const { id, ...data } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID не указан' }, { status: 400 });
    }

    const db = getDb();
    const index = db.reviews.findIndex((r) => r.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Отзыв не найден' }, { status: 404 });
    }

    db.reviews[index] = {
      ...db.reviews[index],
      ...data,
      rating: data.rating !== undefined ? Number(data.rating) : db.reviews[index].rating,
    };

    saveDb(db);
    return NextResponse.json(db.reviews[index]);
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
    db.reviews = db.reviews.filter((r) => r.id !== id);

    saveDb(db);
    return NextResponse.json({ success: true, message: 'Отзыв удален' });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

