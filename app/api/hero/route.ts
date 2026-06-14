import { NextRequest, NextResponse } from 'next/server';
import { getDb, saveDb } from '@/lib/db';
import { prisma } from "@/lib/prisma"

export async function GET() {
	/*  try {
    const db = getDb();
    return NextResponse.json(db.hero);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  } */
	try {
		const hero = await prisma.hero.findFirst()
		return NextResponse.json(hero)
	} catch (error) {
		return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
	}
}

export async function PATCH(req: NextRequest) {
  try {
    const session = req.cookies.get('jumanji_session');
    if (!session || session.value !== 'true') {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 });
    }

    const data = await req.json();
    const db = getDb();

    db.hero = {
      ...db.hero,
      ...data,
    };

    saveDb(db);
    return NextResponse.json(db.hero);
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}

