import { NextRequest, NextResponse } from 'next/server';
import { getDb, saveDb, News } from '@/lib/db';
import { prisma } from "@/lib/prisma"

export async function GET() {
	/* try {
    const db = getDb();
    // Sort news by date descending so the newest stories are on top
    const sortedNews = [...db.news].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return NextResponse.json(sortedNews);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  } */
	try {
		const news = (await prisma.news.findFirst()) || []
		//const sortedNews = [...news].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
		return NextResponse.json(news)
	} catch (error) {
		return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
	}
}

export async function POST(req: NextRequest) {
  try {
    const session = req.cookies.get('jumanji_session');
    if (!session || session.value !== 'true') {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 });
    }

    const body = await req.json();
    const db = getDb();

    const newArticle: News = {
      id: 'n_' + Date.now(),
      title: body.title || 'Новая запись',
      slug: body.slug || ('news_' + Date.now()),
      content: body.content || '',
      excerpt: body.excerpt || '',
      coverImage: body.coverImage || 'https://picsum.photos/seed/news/800/600',
      published: body.published !== undefined ? body.published : true,
      createdAt: new Date().toISOString(),
    };

    db.news.push(newArticle);
    saveDb(db);

    return NextResponse.json(newArticle, { status: 201 });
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
    const index = db.news.findIndex((item) => item.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Новость не найдена' }, { status: 404 });
    }

    db.news[index] = {
      ...db.news[index],
      ...data,
    };

    saveDb(db);
    return NextResponse.json(db.news[index]);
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
    const initialLength = db.news.length;
    db.news = db.news.filter((item) => item.id !== id);

    if (db.news.length === initialLength) {
      return NextResponse.json({ error: 'Новость не найдена' }, { status: 404 });
    }

    saveDb(db);
    return NextResponse.json({ success: true, message: 'Новость удалена' });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

