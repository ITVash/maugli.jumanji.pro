//import { prisma } from "./prisma-client"
//import { PrismaClient } from '@prisma/client';
import { pbkdf2Sync, randomBytes } from 'crypto';
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
import { PrismaClient, Prisma } from './generated/client';
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({
  adapter,
});
//const prisma = new PrismaClient();

// Simple and highly secure password hashing using Node's native crypto
function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  console.log('Start seeding...');

  // 1. Seed Users (Admin and Content Manager)
  console.log('Seeding users...');
  const users = [
    {
      username: 'admin',
      email: 'vash_dn@mail.ru',
      password: hashPassword('dtkjcbgtl2020'),
      role: 'ADMIN',
    },
    {
      username: 'manager',
      email: 'manager@jumanji-dnr.ru',
      password: hashPassword('dtkjcbgtl2026'),
      role: 'CONTENT_MANAGER',
    }
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { username: u.username },
      update: {
        email: u.email,
        password: u.password,
        role: u.role,
      },
      create: u,
    });
  }
  console.log('Seeded Users successfully.');

  // 2. Seed Hero
  const hero = await prisma.hero.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      title: "Детский развлекательный центр Джуманджи",
      subtitle: "Место, где каждый праздник превращается в настоящее приключение",
      ctaText: "Забронировать праздник"
    }
  });
  console.log('Seeded Hero:', hero);

  // 3. Seed About
  const about = await prisma.about.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      text: "Добро пожаловать в «Джуманджи» — уникальное игровое пространство, созданное для того, чтобы дарить детям чистую радость, а родителям — спокойствие и уверенность.",
      history: "Мы открылись, чтобы создать в ДНР идеальное место семейного отдыха. За время работы мы провели более 1000 незабываемых дней рождения, разработали десятки авторских интерактивных квестов и собрали лучшую команду профессиональных аниматоров.",
      mission: "Наша миссия — превращать каждый визит ребенка в захватывающее путешествие в мир фантазий, развивать воображение и дружбу через активные игры."
    }
  });
  console.log('Seeded About:', about);

  // 4. Seed Advantages
  await prisma.advantage.deleteMany({ where: { aboutId: 1 } });
  const advantages = [
    {
      id: "1",
      title: "Безопасная игровая зона",
      description: "Экологичные гипоаллергенные материалы оборудования, мягкое покрытие, регулярная дезинфекция и отсутствие острых углов.",
      icon: "Shield"
    },
    {
      id: "2",
      title: "Профессиональные аниматоры",
      description: "Наши актеры проходят строгий отбор, профильное обучение и искренне любят детей. Более 30 костюмов популярных персонажей.",
      icon: "Sparkles"
    },
    {
      id: "3",
      title: "Индивидуальные программы",
      description: "Мы не работаем по шаблонам. Сценарий, музыка и конкурсы адаптируются под возраст, интересы и характер ребенка.",
      icon: "Crown"
    },
    {
      id: "4",
      title: "Уютная атмосфера",
      description: "Комфортная зона для родителей с мягкими диванами и Wi-Fi, пока дети веселятся под присмотром заботливых кураторов.",
      icon: "Heart"
    }
  ];
  for (const adv of advantages) {
    await prisma.advantage.create({
      data: {
        id: adv.id,
        title: adv.title,
        description: adv.description,
        icon: adv.icon,
        aboutId: 1
      }
    });
  }
  console.log('Seeded Advantages');

  // 5. Seed Services
  const servicesData = [
    {
      id: "s1",
      title: "Празднование Дня Рождения",
      slug: "birthday",
      description: "Комплексная организация самого важного дня в году! Включает аренду банкетного зала, интерактивную программу с любимым персонажем, торжественный вынос торта, мыльные пузыри и мини-дискотеку.",
      price: 6500,
      duration: "3 часа",
      ageGroup: "от 3 до 14 лет",
      image: "https://picsum.photos/seed/birthday/800/600",
      isActive: true
    },
    {
      id: "s2",
      title: "Аренда всего зала",
      slug: "hall-rent",
      description: "Закрытое мероприятие только для вашей компании! Всё пространство центра со всеми игровыми зонами, лабиринтом, батутами и банкетными зонами будет находиться исключительно в вашем распоряжении.",
      price: 3500,
      duration: "от 1 часа",
      ageGroup: "любой возраст",
      image: "https://picsum.photos/seed/hall/800/600",
      isActive: true
    },
    {
      id: "s3",
      title: "Услуги аниматоров (Выезд)",
      slug: "animators",
      description: "Наши харизматичные профессиональные аниматоры приедут на вашу локацию (домой, в ресторан, школу или детский сад) с уникальным ярким реквизитом, музыкальным сопровождением и шоу-программой.",
      price: 2500,
      duration: "1 час",
      ageGroup: "от 2 до 12 лет",
      image: "https://picsum.photos/seed/animator/800/600",
      isActive: true
    },
    {
      id: "s4",
      title: "Приключенческий квест «Джуманджи»",
      slug: "jumanji-quest",
      description: "Легендарный фирменный квест! Детям предстоит разгадать тайны диких джунглей, пройти испытания на ловкость и логику, спасти редких животных и запустить магический кристалл. Мега-эмоции гарантированы!",
      price: 4000,
      duration: "1.5 часа",
      ageGroup: "от 6 до 13 лет",
      image: "https://picsum.photos/seed/quest/800/600",
      isActive: true
    },
    {
      id: "s5",
      title: "Творческие мастер-классы",
      slug: "master-classes",
      description: "Познавательные и увлекательные мастер-классы на выбор: создание слаймов, роспись имбирных пряников, мыловарение, моделирование из шаров или рисование цветным песком. Всё созданное дети забирают с собой!",
      price: 500,
      duration: "1 час",
      ageGroup: "от 4 до 12 лет",
      image: "https://picsum.photos/seed/class/800/600",
      isActive: true
    }
  ];
  for (const s of servicesData) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {
        title: s.title,
        description: s.description,
        price: s.price,
        duration: s.duration,
        ageGroup: s.ageGroup,
        image: s.image,
        isActive: s.isActive
      },
      create: s
    });
  }
  console.log('Seeded Services');

  // 6. Seed News
  const newsData = [
    {
      id: "n1",
      title: "Грандиозное открытие летнего сезона в «Джуманджи»!",
      slug: "summer-season-open",
      content: "Приглашаем всех маленьких исследователей и их родителей на большое празднование начала лета! Вас ждут бесплатные крио-шоу с мороженым, дискотека с гигантскими шарами, розыгрыш абонементов на игротеку и фотосессия с ростовыми куклами панды и тигра. Вход свободный, праздничная программа начинается в субботу в 12:00!",
      excerpt: "Большой праздник для детей и родителей: крио-шоу, розыгрыш абонементов и море веселья. Вход свободный!",
      coverImage: "https://picsum.photos/seed/summer/800/500",
      published: true,
      createdAt: new Date("2026-06-01T10:00:00Z")
    },
    {
      id: "n2",
      title: "Новые супергерои в нашей команде аниматоров",
      slug: "new-superheroes",
      content: "Спешим поделиться крутой новостью! Мы обновили нашу коллекцию костюмов премиум-класса. Теперь у нас можно заказать Человека-Паука в новейшем костюме из киновселенной, невероятно реалистичного трансформера Бамблби с подсветкой и звуковыми эффектами, а также очаровательную Барби с розовым кенди-баром. Бронируйте любимых героев заранее!",
      excerpt: "Человек-Паук, Бамблби и Барби готовы прийти к вам на праздник! Узнайте подробности о новых премиум костюмах.",
      coverImage: "https://picsum.photos/seed/heroes/800/500",
      published: true,
      createdAt: new Date("2026-05-25T14:30:00Z")
    },
    {
      id: "n3",
      title: "Ура! Запустили новую батутную арену и двухэтажный лабиринт",
      slug: "new-playground-zone",
      content: "Мы стали еще больше и круче! Специально к каникулам в нашем центре завершилась масштабная модернизация основной игровой зоны. Мы установили огромную надувную полосу препятствий, безопасную батутную арену на 4 секции и захватывающий двухэтажный веревочный лабиринт с сухим бассейном из 15 000 разноцветных шариков.",
      excerpt: "Большое обновление центра: огромная полоса препятствий, спортивные безопасные батуты и развивающий лабиринт.",
      coverImage: "https://picsum.photos/seed/playground/800/500",
      published: true,
      createdAt: new Date("2026-05-18T09:15:00Z")
    }
  ];
  for (const n of newsData) {
    await prisma.news.upsert({
      where: { slug: n.slug },
      update: {
        title: n.title,
        content: n.content,
        excerpt: n.excerpt,
        coverImage: n.coverImage,
        published: n.published,
        createdAt: n.createdAt
      },
      create: n
    });
  }
  console.log('Seeded News');

  // 7. Seed Gallery categories
  const categoriesData = [
    { id: "all", name: "Все фото" },
    { id: "birthdays", name: "Дни рождения" },
    { id: "playgrounds", name: "Игровая зона" },
    { id: "quests", name: "Квесты" },
    { id: "shows", name: "Шоу программы" }
  ];
  for (const cat of categoriesData) {
    await prisma.galleryCategory.upsert({
      where: { id: cat.id },
      update: cat,
      create: cat
    });
  }
  console.log('Seeded Gallery Categories');

  // 8. Seed Gallery Items
  await prisma.galleryItem.deleteMany({});
  const itemsData = [
    { id: "g1", title: "Веселый день рождения Ксюши - 7 лет", image: "https://picsum.photos/seed/gal1/800/600", categoryId: "birthdays" },
    { id: "g2", title: "Прохождение лабиринта джунглей", image: "https://picsum.photos/seed/gal2/800/600", categoryId: "playgrounds" },
    { id: "g3", title: "Разгадывание тайн древнего сундука", image: "https://picsum.photos/seed/gal3/800/600", categoryId: "quests" },
    { id: "g4", title: "Фирменное бумажное шоу в разгаре", image: "https://picsum.photos/seed/gal4/800/600", categoryId: "shows" },
    { id: "g5", title: "Шоу мыльных пузырей-гигантов", image: "https://picsum.photos/seed/gal5/800/600", categoryId: "shows" },
    { id: "g6", title: "Уютный праздничный банкетный стол", image: "https://picsum.photos/seed/gal6/800/600", categoryId: "birthdays" },
    { id: "g7", title: "Сухой бассейн с шариками и горки", image: "https://picsum.photos/seed/gal7/800/600", categoryId: "playgrounds" },
    { id: "g8", title: "Командный победный клич юных следопытов", image: "https://picsum.photos/seed/gal8/800/600", categoryId: "quests" }
  ];
  for (const item of itemsData) {
    await prisma.galleryItem.create({ data: item });
  }
  console.log('Seeded Gallery Items');

  // 9. Seed Reviews
  await prisma.review.deleteMany({});
  const reviewsData = [
    { id: "r1", name: "Екатерина Соловей", avatar: "👩", rating: 5, text: "Отмечали 8-летие сына. Это было великолепно! Квест с дикими зверями увлек всех гостей, аниматоры выложились на 200%. Площадка очень безопасная, чистая и красивая. Администраторы помогли с сервировкой и тортом. Сын сказал, это его лучший день рождения!" },
    { id: "r2", name: "Дмитрий Воронов", avatar: "👨", rating: 5, text: "Регулярно заходим сюда поиграть на выходных. Очень радует качество лабиринта и вежливость персонала. Дети в восторге от огромного сухого бассейна и батутов, уходить всегда отказываются со слезами!) Родителям тоже комфортно ждать." },
    { id: "r3", name: "Мария Кравченко", avatar: "👩", rating: 5, text: "Заказывали аниматоров «Джуманджи» с выездом на дом. Приехали минута в минуту, роскошные костюмы Барби и Кена, потрясающий звук и вовлечение всех детей, даже самых скромных. Танцевали, играли, смеялись взахлеб! Большое спасибо!" }
  ];
  for (const r of reviewsData) {
    await prisma.review.create({ data: r });
  }
  console.log('Seeded Reviews');

  // 10. Seed Bookings
  await prisma.booking.deleteMany({});
  const bookingsData = [
    {
      id: "b1",
      name: "Анна Петрова",
      phone: "+380711234567",
      eventType: "День Рождения (7 лет)",
      date: "2026-06-25",
      comment: "Будет около 10 детей. Хотим аниматора Пирата.",
      status: "PENDING",
      createdAt: new Date("2026-06-09T15:20:00Z")
    },
    {
      id: "b2",
      name: "Сергей Семенов",
      phone: "+380719876543",
      eventType: "Аренда всего зала",
      date: "2026-06-28",
      comment: "Празднуем выпускной младшей школы, 20 детей.",
      status: "CONFIRMED",
      createdAt: new Date("2026-06-10T09:00:00Z")
    }
  ];
  for (const b of bookingsData) {
    await prisma.booking.create({ data: b });
  }
  console.log('Seeded Bookings');

  // 11. Seed Contacts
  const contacts = await prisma.contact.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      address: "ДНР, г. Донецк, ул. Краснознаменная 168, 2 этаж",
      phone: "+38 (071) 753-42-10",
      telegram: "@jumanji_dnr",
      vk: "vk.com/jumanji_donetsk",
      email: "info@jumanji-dnr.ru",
      workingHours: "Ежедневно с 10:00 до 21:00"
    }
  });
  console.log('Seeded Contacts:', contacts);

  console.log('Seeding finished successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
