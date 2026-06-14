import { NextRequest, NextResponse } from 'next/server';
import { getDb, saveDb, GalleryItem } from '@/lib/db';
import { prisma } from "@/lib/prisma"

export async function GET() {
	/* try {
    const db = getDb();
    return NextResponse.json({
      images: db.gallery,
      categories: db.galleryCategories,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  } */
	try {
		const gallery = await prisma.galleryItem.findFirst()
		return NextResponse.json(gallery)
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

    if (body.action === 'ADD_CATEGORY') {
      const newCategory = {
        id: 'cat_' + Date.now(),
        name: body.name || 'Новая категория',
      };
      db.galleryCategories.push(newCategory);
      saveDb(db);
      return NextResponse.json(newCategory, { status: 201 });
    }

    const newItem: GalleryItem = {
      id: 'g_' + Date.now(),
      title: body.title || 'Фото',
      image: body.image || 'https://picsum.photos/seed/gallery/800/600',
      categoryId: body.categoryId || 'all',
    };

    db.gallery.push(newItem);
    saveDb(db);

    return NextResponse.json(newItem, { status: 201 });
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
    db.gallery = db.gallery.filter((item) => item.id !== id);

    saveDb(db);
    return NextResponse.json({ success: true, message: 'Изображение удалено' });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

