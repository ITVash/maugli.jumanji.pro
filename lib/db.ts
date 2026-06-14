import fs from 'fs';
import path from 'path';

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  duration: string;
  ageGroup: string;
  image: string;
  isActive: boolean;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  published: boolean;
  createdAt: string;
}

export interface GalleryCategory {
  id: string;
  name: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  categoryId: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  eventType: string;
  date: string;
  comment?: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}

export interface ContactData {
  address: string;
  phone: string;
  telegram: string;
  vk: string;
  email: string;
  workingHours: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  ctaText: string;
}

export interface AboutData {
  text: string;
  history: string;
  mission: string;
  advantages: { id: string; title: string; description: string; icon: string }[];
}

export interface DbSchema {
  hero: HeroData;
  about: AboutData;
  services: Service[];
  news: News[];
  galleryCategories: GalleryCategory[];
  gallery: GalleryItem[];
  reviews: Review[];
  bookings: Booking[];
  contacts: ContactData;
}

const DB_FILE_PATH = path.join(process.cwd(), 'jumanji_db.json');

const DEFAULT_DB: DbSchema = {
  hero: {
    title: "Детский развлекательный центр Джуманджи",
    subtitle: "Место, где каждый праздник превращается в настоящее приключение",
    ctaText: "Забронировать праздник"
  },
  about: {
    text: "Добро пожаловать в «Джуманджи» — уникальное игровое пространство, созданное для того, чтобы дарить детям чистую радость, а родителям — спокойствие и уверенность.",
    history: "Мы открылись, чтобы создать в ДНР идеальное место семейного отдыха. За время работы мы провели более 1000 незабываемых дней рождения, разработали десятки авторских интерактивных квестов и собрали лучшую команду профессиональных аниматоров.",
    mission: "Наша миссия — превращать каждый визит ребенка в захватывающее путешествие в мир фантазий, развивать воображение и дружбу через активные игры.",
    advantages: [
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
    ]
  },
  services: [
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
  ],
  news: [
    {
      id: "n1",
      title: "Грандиозное открытие летнего сезона в «Джуманджи»!",
      slug: "summer-season-open",
      content: "Приглашаем всех маленьких исследователей и их родителей на большое празднование начала лета! Вас ждут бесплатные крио-шоу с мороженым, дискотека с гигантскими шарами, розыгрыш абонементов на игротеку и фотосессия с ростовыми куклами панды и тигра. Вход свободный, праздничная программа начинается в субботу в 12:00!",
      excerpt: "Большой праздник для детей и родителей: крио-шоу, розыгрыш абонементов и море веселья. Вход свободный!",
      coverImage: "https://picsum.photos/seed/summer/800/500",
      published: true,
      createdAt: "2026-06-01T10:00:00Z"
    },
    {
      id: "n2",
      title: "Новые супергерои в нашей команде аниматоров",
      slug: "new-superheroes",
      content: "Спешим поделиться крутой новостью! Мы обновили нашу коллекцию костюмов премиум-класса. Теперь у нас можно заказать Человека-Паука в новейшем костюме из киновселенной, невероятно реалистичного трансформера Бамблби с подсветкой и звуковыми эффектами, а также очаровательную Барби с розовым кенди-баром. Бронируйте любимых героев заранее!",
      excerpt: "Человек-Паук, Бамблби и Барби готовы прийти к вам на праздник! Узнайте подробности о новых премиум костюмах.",
      coverImage: "https://picsum.photos/seed/heroes/800/500",
      published: true,
      createdAt: "2026-05-25T14:30:00Z"
    },
    {
      id: "n3",
      title: "Ура! Запустили новую батутную арену и двухэтажный лабиринт",
      slug: "new-playground-zone",
      content: "Мы стали еще больше и круче! Специально к каникулам в нашем центре завершилась масштабная модернизация основной игровой зоны. Мы установили огромную надувную полосу препятствий, безопасную батутную арену на 4 секции и захватывающий двухэтажный веревочный лабиринт с сухим бассейном из 15 000 разноцветных шариков.",
      excerpt: "Большое обновление центра: огромная полоса препятствий, спортивные безопасные батуты и развивающий лабиринт.",
      coverImage: "https://picsum.photos/seed/playground/800/500",
      published: true,
      createdAt: "2026-05-18T09:15:00Z"
    }
  ],
  galleryCategories: [
    { id: "all", name: "Все фото" },
    { id: "birthdays", name: "Дни рождения" },
    { id: "playgrounds", name: "Игровая зона" },
    { id: "quests", name: "Квесты" },
    { id: "shows", name: "Шоу программы" }
  ],
  gallery: [
    { id: "g1", title: "Веселый день рождения Ксюши - 7 лет", image: "https://picsum.photos/seed/gal1/800/600", categoryId: "birthdays" },
    { id: "g2", title: "Прохождение лабиринта джунглей", image: "https://picsum.photos/seed/gal2/800/600", categoryId: "playgrounds" },
    { id: "g3", title: "Разгадывание тайн древнего сундука", image: "https://picsum.photos/seed/gal3/800/600", categoryId: "quests" },
    { id: "g4", title: "Фирменное бумажное шоу в разгаре", image: "https://picsum.photos/seed/gal4/800/600", categoryId: "shows" },
    { id: "g5", title: "Шоу мыльных пузырей-гигантов", image: "https://picsum.photos/seed/gal5/800/600", categoryId: "shows" },
    { id: "g6", title: "Уютный праздничный банкетный стол", image: "https://picsum.photos/seed/gal6/800/600", categoryId: "birthdays" },
    { id: "g7", title: "Сухой бассейн с шариками и горки", image: "https://picsum.photos/seed/gal7/800/600", categoryId: "playgrounds" },
    { id: "g8", title: "Командный победный клич юных следопытов", image: "https://picsum.photos/seed/gal8/800/600", categoryId: "quests" }
  ],
  reviews: [
    { id: "r1", name: "Екатерина Соловей", avatar: "👩", rating: 5, text: "Отмечали 8-летие сына. Это было великолепно! Квест с дикими зверями увлек всех гостей, аниматоры выложились на 200%. Площадка очень безопасная, чистая и красивая. Администраторы помогли с сервировкой и тортом. Сын сказал, это его лучший день рождения!" },
    { id: "r2", name: "Дмитрий Воронов", avatar: "👨", rating: 5, text: "Регулярно заходим сюда поиграть на выходных. Очень радует качество лабиринта и вежливость персонала. Дети в восторге от огромного сухого бассейна и батутов, уходить всегда отказываются со слезами!) Родителям тоже комфортно ждать." },
    { id: "r3", name: "Мария Кравченко", avatar: "👩", rating: 5, text: "Заказывали аниматоров «Джуманджи» с выездом на дом. Приехали минута в минуту, роскошные костюмы Барби и Кена, потрясающий звук и вовлечение всех детей, даже самых скромных. Танцевали, играли, смеялись взахлеб! Большое спасибо!" }
  ],
  bookings: [
    {
      id: "b1",
      name: "Анна Петрова",
      phone: "+380711234567",
      eventType: "День Рождения (7 лет)",
      date: "2026-06-25",
      comment: "Будет около 10 детей. Хотим аниматора Пирата.",
      status: "PENDING",
      createdAt: "2026-06-09T15:20:00Z"
    },
    {
      id: "b2",
      name: "Сергей Семенов",
      phone: "+380719876543",
      eventType: "Аренда всего зала",
      date: "2026-06-28",
      comment: "Празднуем выпускной младшей школы, 20 детей.",
      status: "CONFIRMED",
      createdAt: "2026-06-10T09:00:00Z"
    }
  ],
  contacts: {
    address: "ДНР, г. Донецк, ул. Краснознаменная 168, 2 этаж",
    phone: "+38 (071) 753-42-10",
    telegram: "@jumanji_dnr",
    vk: "vk.com/jumanji_donetsk",
    email: "info@jumanji-dnr.ru",
    workingHours: "Ежедневно с 10:00 до 21:00"
  }
};

export function getDb(): DbSchema {
  if (!fs.existsSync(DB_FILE_PATH)) {
    saveDb(DEFAULT_DB);
    return DEFAULT_DB;
  }
  try {
    const data = fs.readFileSync(DB_FILE_PATH, 'utf-8');
    return JSON.parse(data) as DbSchema;
  } catch (error) {
    console.error('Error reading DB, resetting to default', error);
    saveDb(DEFAULT_DB);
    return DEFAULT_DB;
  }
}

export function saveDb(data: DbSchema) {
  try {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing DB', error);
  }
}
