import { NextRequest, NextResponse } from 'next/server';
import { getDb, saveDb, Service } from '@/lib/db';
import { prisma } from "@/lib/prisma"

export async function GET() {
	/*  try {
    const db = getDb();
    return NextResponse.json(db.services);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  } */
	try {
		const services = await prisma.service.findFirst()
		return NextResponse.json(services)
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

    const newService: Service = {
      id: 's_' + Date.now(),
      title: body.title || 'Новая услуга',
      slug: body.slug || ('service_' + Date.now()),
      description: body.description || '',
      price: Number(body.price) || 0,
      duration: body.duration || '1 час',
      ageGroup: body.ageGroup || 'любой',
      image: body.image || 'https://picsum.photos/seed/service/800/600',
      isActive: body.isActive !== undefined ? body.isActive : true,
    };

    db.services.push(newService);
    saveDb(db);

    return NextResponse.json(newService, { status: 201 });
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
    const index = db.services.findIndex((s) => s.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Услуга не найдена' }, { status: 404 });
    }

    db.services[index] = {
      ...db.services[index],
      ...data,
      price: data.price !== undefined ? Number(data.price) : db.services[index].price,
    };

    saveDb(db);
    return NextResponse.json(db.services[index]);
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
    const initialLength = db.services.length;
    db.services = db.services.filter((s) => s.id !== id);

    if (db.services.length === initialLength) {
      return NextResponse.json({ error: 'Услуга не найдена' }, { status: 404 });
    }

    saveDb(db);
    return NextResponse.json({ success: true, message: 'Услуга удалена' });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

