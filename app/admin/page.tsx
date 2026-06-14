'use client';

import React, { useState, useEffect } from 'react';
import { 
  Lock, User, Eye, Loader2, KeyRound, LogOut, LayoutDashboard, 
  Layers, FileText, Images, HeartHandshake, PhoneCall, Plus, Trash2, 
  Check, X, ToggleLeft, ToggleRight, Sparkles, AlertCircle, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

type Tab = 'bookings' | 'services' | 'news' | 'gallery' | 'reviews' | 'settings';

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  
  // Login form status
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // DB Data status
  const [activeTab, setActiveTab] = useState<Tab>('bookings');
  const [loadingDb, setLoadingDb] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [about, setAbout] = useState<any>(null);
  const [hero, setHero] = useState<any>(null);
  const [contacts, setContacts] = useState<any>(null);

  // Form states for creating/editing items
  const [serviceForm, setServiceForm] = useState({ title: '', price: '', duration: '', ageGroup: '', description: '', image: '', isActive: true });
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  const [newsForm, setNewsForm] = useState({ title: '', excerpt: '', content: '', coverImage: '', published: true });
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);

  const [galleryForm, setGalleryForm] = useState({ title: '', image: '', categoryId: 'birthdays' });
  const [reviewForm, setReviewForm] = useState({ name: '', avatar: '👩', rating: 5, text: '' });
  
  const [aboutForm, setAboutForm] = useState({ text: '', history: '', mission: '' });
  const [heroForm, setHeroForm] = useState({ title: '', subtitle: '', ctaText: '' });
  const [contactsForm, setContactsForm] = useState({ address: '', phone: '', telegram: '', vk: '', email: '', workingHours: '' });

  // Fetch all CMS options
  const loadAllData = async () => {
    setLoadingDb(true);
    try {
      const [bRes, sRes, nRes, gRes, rRes, aRes, hRes, cRes] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/services'),
        fetch('/api/news'),
        fetch('/api/gallery'),
        fetch('/api/reviews'),
        fetch('/api/about'),
        fetch('/api/hero'),
        fetch('/api/contacts'),
      ]);

      if (bRes.ok) setBookings(await bRes.json());
      if (sRes.ok) setServices(await sRes.json());
      if (nRes.ok) setNews(await nRes.json());
      
      if (gRes.ok) {
        const gal = await gRes.json();
        setGallery(gal.images || []);
        setCategories(gal.categories || []);
      }
      
      if (rRes.ok) setReviews(await rRes.json());
      if (aRes.ok) {
        const ab = await aRes.json();
        setAbout(ab);
        setAboutForm({ text: ab.text, history: ab.history, mission: ab.mission });
      }
      if (hRes.ok) {
        const hr = await hRes.json();
        setHero(hr);
        setHeroForm({ title: hr.title, subtitle: hr.subtitle, ctaText: hr.ctaText });
      }
      if (cRes.ok) {
        const co = await cRes.json();
        setContacts(co);
        setContactsForm({
          address: co.address,
          phone: co.phone,
          telegram: co.telegram,
          vk: co.vk,
          email: co.email,
          workingHours: co.workingHours
        });
      }
    } catch (err) {
      console.error('Failed to load DB data', err);
    } finally {
      setLoadingDb(false);
    }
  };

  // Load Admin auth state on mount
  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();
      if (data && data.authenticated) {
        setAuthenticated(true);
        loadAllData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkSession();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setAuthenticated(true);
        loadAllData();
      } else {
        setLoginError(data.error || 'Неверный адрес почты или пароль');
      }
    } catch (err) {
      setLoginError('Ошибка подключения к серверу');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  // BOOKINGS CONTROL
  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
      }
    } catch (err) {
      alert('Ошибка при изменении статуса');
    }
  };

  const deleteBooking = async (id: string) => {
    if (!confirm('Вы действительно хотите удалить эту заявку?')) return;
    try {
      const res = await fetch(`/api/bookings?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBookings(bookings.filter(b => b.id !== id));
      }
    } catch (err) {
      alert('Ошибка при удалении');
    }
  };

  // SERVICES CRUD
  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingServiceId) {
        // Edit mode
        const res = await fetch('/api/services', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingServiceId, ...serviceForm }),
        });
        if (res.ok) {
          const updated = await res.json();
          setServices(services.map(s => s.id === editingServiceId ? updated : s));
          setEditingServiceId(null);
          setServiceForm({ title: '', price: '', duration: '', ageGroup: '', description: '', image: '', isActive: true });
        }
      } else {
        // Create mode
        const res = await fetch('/api/services', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(serviceForm),
        });
        if (res.ok) {
          const created = await res.json();
          setServices([...services, created]);
          setServiceForm({ title: '', price: '', duration: '', ageGroup: '', description: '', image: '', isActive: true });
        }
      }
    } catch (err) {
      alert('Ошибка при сохранении услуги');
    }
  };

  const deleteService = async (id: string) => {
    if (!confirm('Вы действительно хотите удалить эту услугу?')) return;
    try {
      const res = await fetch(`/api/services?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setServices(services.filter(s => s.id !== id));
      }
    } catch (err) {
      alert('Ошибка при удалении услуги');
    }
  };

  // NEWS CRUD
  const saveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingNewsId) {
        const res = await fetch('/api/news', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingNewsId, ...newsForm }),
        });
        if (res.ok) {
          const updated = await res.json();
          setNews(news.map(n => n.id === editingNewsId ? updated : n));
          setEditingNewsId(null);
          setNewsForm({ title: '', excerpt: '', content: '', coverImage: '', published: true });
        }
      } else {
        const res = await fetch('/api/news', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newsForm),
        });
        if (res.ok) {
          const created = await res.json();
          setNews([created, ...news]);
          setNewsForm({ title: '', excerpt: '', content: '', coverImage: '', published: true });
        }
      }
    } catch (err) {
      alert('Ошибка при сохранении новости');
    }
  };

  const deleteNews = async (id: string) => {
    if (!confirm('Удалить эту статью из блога?')) return;
    try {
      const res = await fetch(`/api/news?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setNews(news.filter(n => n.id !== id));
      }
    } catch (err) {
      alert('Ошибка при удалении новости');
    }
  };

  // GALLERY CRUD
  const addGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(galleryForm),
      });
      if (res.ok) {
        const created = await res.json();
        setGallery([...gallery, created]);
        setGalleryForm({ title: '', image: '', categoryId: 'birthdays' });
      }
    } catch (err) {
      alert('Ошибка добавления фото');
    }
  };

  const deleteGalleryItem = async (id: string) => {
    if (!confirm('Удалить это изображение?')) return;
    try {
      const res = await fetch(`/api/gallery?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setGallery(gallery.filter(item => item.id !== id));
      }
    } catch (err) {
      alert('Ошибка при удалении');
    }
  };

  // REVIEWS CRUD
  const saveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewForm),
      });
      if (res.ok) {
        const created = await res.json();
        setReviews([created, ...reviews]);
        setReviewForm({ name: '', avatar: '👩', rating: 5, text: '' });
      }
    } catch (err) {
      alert('Ошибка при сохранении отзыва');
    }
  };

  const deleteReview = async (id: string) => {
    if (!confirm('Удалить этот отзыв?')) return;
    try {
      const res = await fetch(`/api/reviews?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setReviews(reviews.filter(r => r.id !== id));
      }
    } catch (err) {
      alert('Ошибка при удалении');
    }
  };

  // SETTINGS EDITORS (Hero / About / Contacts)
  const updateSettings = async (section: 'hero' | 'about' | 'contacts', formData: any) => {
    try {
      const res = await fetch(`/api/${section}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert('Изменения успешно сохранены!');
        loadAllData();
      } else {
        alert('Ошибка при обновлении на сервере');
      }
    } catch (err) {
      alert('Не удалось связаться с сервером');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans">
        <Loader2 className="w-10 h-10 animate-spin text-green-600" />
      </div>
    );
  }

  // LOGIN SCREEN
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-green-950 flex items-center justify-center font-sans px-4 relative overflow-hidden">
        {/* Background jungle patterns */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-900/40 rounded-full pointer-events-none transform -translate-x-12 -translate-y-12" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-800/20 rounded-full pointer-events-none transform translate-x-12 translate-y-12" />

        <div className="relative w-full max-w-sm z-10">
          <div className="text-center mb-8">
            <span className="text-5xl select-none">🦁</span>
            <h1 className="text-3xl font-extrabold text-white mt-3 tracking-tight">Джуманджи CMS</h1>
            <p className="text-green-300 text-sm mt-1">Панель управления развлекательным центром</p>
          </div>

          <form onSubmit={handleLogin} className="bg-white p-8 rounded-3xl border border-white/10 shadow-2xl space-y-5">
            <div className="text-center border-b border-gray-100 pb-4 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full font-bold">
                <KeyRound className="w-3.5 h-3.5" /> Вход для персонала
              </span>
            </div>

            {loginError && (
              <div className="p-3 text-sm text-red-700 bg-red-50 rounded-xl border border-red-150 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">E-mail администратора</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@jumanji.ru"
                  className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none text-gray-800 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Пароль</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none text-gray-800 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-amber-500/20 transform active:scale-98 transition text-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75 disabled:transform-none"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Входим...
                </>
              ) : (
                'Авторизоваться'
              )}
            </button>
            <div className="text-center pt-2">
              <a href="/" className="text-xs text-green-700 hover:text-green-800 font-bold">
                Вернуться на сайт
              </a>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // WORKSPACE SCREEN
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      
      {/* CMS Header Top Bar */}
      <header className="bg-green-950 text-white py-4 px-6 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl select-none">🦁</span>
          <div>
            <h1 className="font-black text-lg tracking-tight leading-none">Джуманджи CMS</h1>
            <span className="text-[10px] text-green-300 font-bold uppercase tracking-widest mt-1 block">Консоль администратора</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1 text-xs text-green-300 hover:text-white transition bg-green-900/60 border border-green-800 px-3 py-1.5 rounded-lg"
          >
            <Eye className="w-3.5 h-3.5" /> На сайт
          </a>
          <button
            onClick={handleLogout}
            className="p-2 text-red-300 hover:text-red-100 bg-red-950/40 border border-red-900/20 rounded-lg transition hover:bg-red-950 block cursor-pointer"
            title="Выйти"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Panel Content Workspace */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Sidebar Tabs */}
        <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-4 md:py-8 space-y-2 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible shrink-0">
          
          <button
            onClick={() => setActiveTab('bookings')}
            className={`w-full text-left font-bold text-sm px-4 py-3 rounded-xl transition flex items-center gap-2.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'bookings' ? 'bg-green-600 text-white shadow-md shadow-green-600/10' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Заявки ({bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`w-full text-left font-bold text-sm px-4 py-3 rounded-xl transition flex items-center gap-2.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'services' ? 'bg-green-600 text-white shadow-md shadow-green-600/10' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Услуги ({services.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`w-full text-left font-bold text-sm px-4 py-3 rounded-xl transition flex items-center gap-2.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'news' ? 'bg-green-600 text-white shadow-md shadow-green-600/10' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Новости ({news.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`w-full text-left font-bold text-sm px-4 py-3 rounded-xl transition flex items-center gap-2.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'gallery' ? 'bg-green-600 text-white shadow-md shadow-green-600/10' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Images className="w-4 h-4" />
            <span>Галерея ({gallery.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`w-full text-left font-bold text-sm px-4 py-3 rounded-xl transition flex items-center gap-2.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'reviews' ? 'bg-green-600 text-white shadow-md shadow-green-600/10' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Отзывы ({reviews.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left font-bold text-sm px-4 py-3 rounded-xl transition flex items-center gap-2.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'settings' ? 'bg-green-600 text-white shadow-md shadow-green-600/10' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Настройки CMS</span>
          </button>

        </aside>

        {/* Dashboard Panels */}
        <main className="flex-1 p-6 overflow-y-auto">
          {loadingDb ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="w-10 h-10 animate-spin text-green-600" />
            </div>
          ) : (
            <>
              {/* 1. TAB: BOOKINGS CRM */}
              {activeTab === 'bookings' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-black text-gray-900 font-sans">CRM заявок на праздники</h2>
                      <p className="text-sm text-gray-500 mt-1">Здесь собираются все бронирования от родителей. Вы можете координировать статусы.</p>
                    </div>
                    <button
                      onClick={loadAllData}
                      className="p-2 text-gray-500 hover:text-green-600 bg-white border border-gray-200 rounded-xl hover:shadow duration-150 cursor-pointer"
                      title="Обновить"
                    >
                      <RefreshCw className="w-4 h-4 text-green-600" />
                    </button>
                  </div>

                  {bookings.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center text-gray-400 border border-gray-150">
                      Новых заявок пока нет. Всё свободно! 🏝️
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {bookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="bg-white rounded-2xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3 border-b border-gray-100 pb-2.5">
                              <span className="text-xs text-gray-400 font-mono">
                                {new Date(booking.createdAt).toLocaleDateString('ru-RU')}
                              </span>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                booking.status === 'CONFIRMED' ? 'bg-green-50 text-green-600 border border-green-200' :
                                booking.status === 'CANCELLED' ? 'bg-red-50 text-red-500 border border-red-200' :
                                'bg-yellow-50 text-yellow-600 border border-yellow-250'
                              }`}>
                                {booking.status === 'CONFIRMED' ? 'ПОДТВЕРЖДЕНО' :
                                 booking.status === 'CANCELLED' ? 'ОТМЕНЕНО' : 'ОЖИДАЕТ СВЯЗИ'}
                              </span>
                            </div>

                            <h3 className="font-extrabold text-base text-gray-900 leading-tight select-text">{booking.name}</h3>
                            <p className="text-sm text-green-700 font-bold mt-1 select-text">{booking.phone}</p>
                            
                            <table className="mt-3.5 space-y-1.5 w-full text-xs text-gray-600">
                              <tbody>
                                <tr>
                                  <td className="font-medium text-gray-400 pr-2">Программа:</td>
                                  <td className="font-semibold text-gray-800">{booking.eventType}</td>
                                </tr>
                                <tr>
                                  <td className="font-medium text-gray-400 pr-2">Дата:</td>
                                  <td className="font-semibold text-gray-800 font-mono">{booking.date}</td>
                                </tr>
                              </tbody>
                            </table>

                            {booking.comment && (
                              <div className="mt-3 bg-gray-50 rounded-xl p-3 border border-gray-100 text-xs text-gray-500 italic select-text">
                                &ldquo;{booking.comment}&rdquo;
                              </div>
                            )}
                          </div>

                          <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5">
                            {booking.status === 'PENDING' && (
                              <>
                                <button
                                  onClick={() => updateBookingStatus(booking.id, 'CONFIRMED')}
                                  className="p-1 px-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                                  title="Принять"
                                >
                                  <Check className="w-3.5 h-3.5" /> Подтвердить
                                </button>
                                <button
                                  onClick={() => updateBookingStatus(booking.id, 'CANCELLED')}
                                  className="p-1 px-2.5 bg-gray-100 hover:bg-red-50 hover:text-red-500 text-gray-600 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer font-sans"
                                  title="Отменить"
                                >
                                  <X className="w-3.5 h-3.5" /> Отклонить
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => deleteBooking(booking.id)}
                              className="p-1.5 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg transition cursor-pointer"
                              title="Удалить навсегда"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 2. TAB: SERVICES CRUD */}
              {activeTab === 'services' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 font-sans">Управление Услугами</h2>
                    <p className="text-sm text-gray-500 mt-1">Добавляйте, изменяйте или отключайте программы детских праздников.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Panel Left: Services editor form */}
                    <form onSubmit={saveService} className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-150 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-950 mb-2 font-sans">
                        {editingServiceId ? 'Редактировать услугу' : 'Создать новую услугу'}
                      </h3>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Название программы *</label>
                        <input
                          type="text"
                          required
                          value={serviceForm.title}
                          onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                          placeholder="Празднование Дня Рождения"
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Цена руб *</label>
                          <input
                            type="number"
                            required
                            value={serviceForm.price}
                            onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                            placeholder="6500"
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Длительность *</label>
                          <input
                            type="text"
                            required
                            value={serviceForm.duration}
                            onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                            placeholder="3 часа"
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Возрастная группа *</label>
                          <input
                            type="text"
                            required
                            value={serviceForm.ageGroup}
                            onChange={(e) => setServiceForm({ ...serviceForm, ageGroup: e.target.value })}
                            placeholder="от 3 до 14 лет"
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ссылка на фото *</label>
                          <input
                            type="text"
                            required
                            value={serviceForm.image}
                            onChange={(e) => setServiceForm({ ...serviceForm, image: e.target.value })}
                            placeholder="https://picsum.photos/..."
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Описание услуги *</label>
                        <textarea
                          required
                          rows={3}
                          value={serviceForm.description}
                          onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                          placeholder="Спецификации и подробности..."
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition resize-none"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setServiceForm({ ...serviceForm, isActive: !serviceForm.isActive })}
                          className="p-1 focus:outline-none cursor-pointer"
                        >
                          {serviceForm.isActive ? (
                            <ToggleRight className="w-10 h-10 text-green-600" />
                          ) : (
                            <ToggleLeft className="w-10 h-10 text-gray-400" />
                          )}
                        </button>
                        <span className="text-sm font-semibold text-gray-700 select-none">Показывать услугу на сайте</span>
                      </div>

                      <div className="pt-2 flex gap-3">
                        <button
                          type="submit"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl shadow text-sm cursor-pointer"
                        >
                          {editingServiceId ? 'Записать изменения' : 'Создать услугу'}
                        </button>
                        {editingServiceId && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingServiceId(null);
                              setServiceForm({ title: '', price: '', duration: '', ageGroup: '', description: '', image: '', isActive: true });
                            }}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3.5 px-4 rounded-xl text-sm cursor-pointer"
                          >
                            Отмена
                          </button>
                        )}
                      </div>
                    </form>

                    {/* Panel Right: Services list */}
                    <div className="lg:col-span-7 space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-900 font-sans">Текущие услуги на сайте</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {services.map((s) => (
                          <div key={s.id} className="bg-white rounded-2xl p-4 border border-gray-150 shadow-sm flex flex-col justify-between">
                            <div>
                              <div className="relative h-28 rounded-xl overflow-hidden mb-3">
                                <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                                <div className="absolute top-2 right-2 bg-amber-500 text-white font-bold text-xs px-2 py-0.5 rounded-full">
                                  {s.price} ₽
                                </div>
                              </div>
                              <h4 className="font-extrabold text-sm text-gray-800 leading-tight select-text">{s.title}</h4>
                              <p className="text-xs text-gray-400 font-semibold mt-1">{s.duration} • {s.ageGroup}</p>
                              <span className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-wide font-bold mt-2 px-2 py-0.5 rounded-full ${
                                s.isActive ? 'bg-green-50 text-green-600 border border-green-150' : 'bg-gray-50 text-gray-400 border border-gray-150'
                              }`}>
                                {s.isActive ? 'Активно' : 'Скрыто'}
                              </span>
                            </div>

                            <div className="mt-4 pt-2.5 border-t border-gray-100 flex justify-end gap-2 text-xs">
                              <button
                                onClick={() => {
                                  setEditingServiceId(s.id);
                                  setServiceForm({
                                    title: s.title,
                                    price: s.price.toString(),
                                    duration: s.duration,
                                    ageGroup: s.ageGroup,
                                    description: s.description,
                                    image: s.image,
                                    isActive: s.isActive
                                  });
                                }}
                                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-bold transition cursor-pointer"
                              >
                                Изменить
                              </button>
                              <button
                                onClick={() => deleteService(s.id)}
                                className="p-1.5 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg transition cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. TAB: NEWS CRUD */}
              {activeTab === 'news' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 font-sans">Управление Блогом и Новостями</h2>
                    <p className="text-sm text-gray-500 mt-1">Публикуйте анонсы, полезные статьи, скидки и новости для родителей.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* News form editor */}
                    <form onSubmit={saveNews} className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-150 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-950 mb-2 font-sans">
                        {editingNewsId ? 'Редактировать новость' : 'Добавить новость'}
                      </h3>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Заголовок новости *</label>
                        <input
                          type="text"
                          required
                          value={newsForm.title}
                          onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                          placeholder="Грандиозное открытие летнего сезона!"
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Краткое описание (превью) *</label>
                        <input
                          type="text"
                          required
                          value={newsForm.excerpt}
                          onChange={(e) => setNewsForm({ ...newsForm, excerpt: e.target.value })}
                          placeholder="Короткий анонс для превью на главной странице..."
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ссылка на обложку *</label>
                        <input
                          type="text"
                          required
                          value={newsForm.coverImage}
                          onChange={(e) => setNewsForm({ ...newsForm, coverImage: e.target.value })}
                          placeholder="https://picsum.photos/..."
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Полный текст новости *</label>
                        <textarea
                          required
                          rows={6}
                          value={newsForm.content}
                          onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                          placeholder="Опишите подробно все детали праздника, даты, условия..."
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition resize-none"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setNewsForm({ ...newsForm, published: !newsForm.published })}
                          className="p-1 focus:outline-none cursor-pointer"
                        >
                          {newsForm.published ? (
                            <ToggleRight className="w-10 h-10 text-green-600" />
                          ) : (
                            <ToggleLeft className="w-10 h-10 text-gray-400" />
                          )}
                        </button>
                        <span className="text-sm font-semibold text-gray-700 select-none">Опубликовать сейчас</span>
                      </div>

                      <div className="pt-2 flex gap-3">
                        <button
                          type="submit"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl text-sm"
                        >
                          {editingNewsId ? 'Записать статью' : 'Опубликовать новость'}
                        </button>
                        {editingNewsId && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingNewsId(null);
                              setNewsForm({ title: '', excerpt: '', content: '', coverImage: '', published: true });
                            }}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3.5 px-4 rounded-xl text-sm"
                          >
                            Отмена
                          </button>
                        )}
                      </div>
                    </form>

                    {/* News grid list */}
                    <div className="lg:col-span-7 space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-900 font-sans">Опубликованные статьи</h3>
                      <div className="space-y-4">
                        {news.map((item) => (
                          <div key={item.id} className="bg-white rounded-2xl p-4 border border-gray-150 shadow-sm flex gap-4 select-text">
                            <img src={item.coverImage} alt={item.title} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <span className="text-[10px] text-gray-400 font-mono">
                                  {new Date(item.createdAt).toLocaleDateString('ru-RU')}
                                </span>
                                <h4 className="font-extrabold text-sm text-gray-800 leading-tight mt-0.5">{item.title}</h4>
                                <p className="text-xs text-gray-500 truncate mt-1">{item.excerpt}</p>
                              </div>
                              <div className="flex items-center justify-between border-t border-gray-50 mt-3 pt-2">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  item.published ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'
                                }`}>
                                  {item.published ? 'Опубликовано' : 'Черновик'}
                                </span>
                                <div className="flex gap-2 text-xs">
                                  <button
                                    onClick={() => {
                                      setEditingNewsId(item.id);
                                      setNewsForm({
                                        title: item.title,
                                        excerpt: item.excerpt,
                                        content: item.content,
                                        coverImage: item.coverImage,
                                        published: item.published
                                      });
                                    }}
                                    className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md font-bold transition"
                                  >
                                    Правка
                                  </button>
                                  <button
                                    onClick={() => deleteNews(item.id)}
                                    className="p-1 bg-red-50 hover:bg-red-100 text-red-500 rounded-md transition"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. TAB: GALLERY ITEMS */}
              {activeTab === 'gallery' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 font-sans">Управление Фотогалереей</h2>
                    <p className="text-sm text-gray-500 mt-1">Добавляйте живые фотографии с праздников, чтобы родители видели всю красоту центра.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Add gallery item form */}
                    <form onSubmit={addGalleryItem} className="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-150 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-950 font-sans">Новый фото-снимок</h3>
                      
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Заголовок / Описание фото</label>
                        <input
                          type="text"
                          required
                          value={galleryForm.title}
                          onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                          placeholder="День рождения Ксюши — 7 лет"
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ссылка на фото-файл</label>
                        <input
                          type="text"
                          required
                          value={galleryForm.image}
                          onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                          placeholder="https://picsum.photos/..."
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Раздел / Категория</label>
                        <select
                          value={galleryForm.categoryId}
                          onChange={(e) => setGalleryForm({ ...galleryForm, categoryId: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm text-gray-800 outline-none transition"
                        >
                          {categories.filter(c => c.id !== 'all').map((cat) => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl text-sm"
                      >
                        Загрузить снимок в Джунгли 🌴
                      </button>
                    </form>

                    {/* Image grid layout */}
                    <div className="lg:col-span-8 space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-900 font-sans">Загруженные фотографии</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {gallery.map((img) => (
                          <div key={img.id} className="bg-white rounded-2xl overflow-hidden border border-gray-150 shadow-sm relative group">
                            <img src={img.image} alt={img.title} className="w-full aspect-4/3 object-cover" />
                            <div className="p-2.5">
                              <h4 className="font-bold text-xs text-gray-800 truncate" title={img.title}>{img.title}</h4>
                              <p className="text-[10px] text-gray-400 font-bold mt-0.5">
                                {categories.find(c => c.id === img.categoryId)?.name || 'Общая'}
                              </p>
                            </div>
                            <button
                              onClick={() => deleteGalleryItem(img.id)}
                              className="absolute top-2 right-2 bg-black/60 hover:bg-red-600 text-white p-1.5 rounded-full transition"
                              aria-label="Удалить"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. TAB: REVIEWS PANEL */}
              {activeTab === 'reviews' && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 font-sans">Редактирование Отзывов</h2>
                    <p className="text-sm text-gray-500 mt-1">Добавляйте отзывы благодарных родителей или модерируйте текущий список.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Add review form */}
                    <form onSubmit={saveReview} className="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-150 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-950 font-sans">Добавить отзыв в слайдер</h3>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Имя родителя</label>
                        <input
                          type="text"
                          required
                          value={reviewForm.name}
                          onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                          placeholder="Светлана Орлова"
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Аватар (иконка)</label>
                          <select
                            value={reviewForm.avatar}
                            onChange={(e) => setReviewForm({ ...reviewForm, avatar: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                          >
                            <option value="👩">👩 Мама</option>
                            <option value="👨">👨 Папа</option>
                            <option value="👵">👵 Бабушка</option>
                            <option value="👶">👶 Малыш</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Оценка (звезды)</label>
                          <select
                            value={reviewForm.rating}
                            onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition"
                          >
                            <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
                            <option value={4}>⭐⭐⭐⭐ (4)</option>
                            <option value={3}>⭐⭐⭐ (3)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Текст отзыва</label>
                        <textarea
                          required
                          rows={4}
                          value={reviewForm.text}
                          onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                          placeholder="Напишите слова благодарности..."
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3.5 py-2 text-sm outline-none text-gray-800 transition resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl text-sm"
                      >
                        Опубликовать отзыв
                      </button>
                    </form>

                    {/* Review list */}
                    <div className="lg:col-span-8 space-y-4">
                      <h3 className="font-extrabold text-lg text-gray-900 font-sans">Текущие отзывы на сайте</h3>
                      <div className="space-y-4">
                        {reviews.map((r) => (
                          <div key={r.id} className="bg-white rounded-2xl p-4 border border-gray-150 shadow-sm flex items-start gap-4 select-text">
                            <div className="text-3xl p-2 bg-gray-50 rounded-xl border border-gray-100 select-none">
                              {r.avatar}
                            </div>
                            <div className="flex-1 space-y-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-bold text-sm text-gray-800">{r.name}</h4>
                                <button
                                  onClick={() => deleteReview(r.id)}
                                  className="text-red-500 hover:text-red-700 transition"
                                  title="Удалить"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                              <div className="flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <span key={i} className="text-xs">{i < r.rating ? '⭐' : '☆'}</span>
                                ))}
                              </div>
                              <p className="text-xs text-gray-600 italic mt-2 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 6. TAB: CMS SETTINGS (Hero / About / Contacts) */}
              {activeTab === 'settings' && (
                <div className="space-y-8 select-text">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 font-sans flex items-center gap-1.5">
                      <Sparkles className="text-amber-500" /> Текстовые блоки CMS
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Здесь настраиваются все общие описания, телефоны, адреса, заголовки Hero.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* General Contacts Block */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
                      <h3 className="font-extrabold text-base text-gray-900 border-b border-gray-100 pb-2.5">Телефоны и Контакты в Донецке</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-gray-400 mb-1">Адрес центра</label>
                          <input
                            type="text"
                            value={contactsForm.address}
                            onChange={(e) => setContactsForm({ ...contactsForm, address: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 mb-1">Номер телефона</label>
                          <input
                            type="text"
                            value={contactsForm.phone}
                            onChange={(e) => setContactsForm({ ...contactsForm, phone: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-gray-400 mb-1">Группа ВК link</label>
                            <input
                              type="text"
                              value={contactsForm.vk}
                              onChange={(e) => setContactsForm({ ...contactsForm, vk: e.target.value })}
                              className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-400 mb-1">Telegram username</label>
                            <input
                              type="text"
                              value={contactsForm.telegram}
                              onChange={(e) => setContactsForm({ ...contactsForm, telegram: e.target.value })}
                              className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 mb-1">Часы работы</label>
                          <input
                            type="text"
                            value={contactsForm.workingHours}
                            onChange={(e) => setContactsForm({ ...contactsForm, workingHours: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition"
                          />
                        </div>
                      </div>
                      <button
                        onClick={() => updateSettings('contacts', contactsForm)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-xl text-xs mt-4"
                      >
                        Записать контакты
                      </button>
                    </div>

                    {/* Hero Display text fields and blocks */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4 flex flex-col justify-between">
                      <div>
                        <h3 className="font-extrabold text-base text-gray-900 border-b border-gray-100 pb-2.5">Заголовки Главного Экрана (Hero)</h3>
                        <div className="space-y-3 mt-3">
                          <div>
                            <label className="block text-xs font-bold text-gray-400 mb-1">Основной заголовок</label>
                            <input
                              type="text"
                              value={heroForm.title}
                              onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                              className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-400 mb-1">Подзаголовок</label>
                            <input
                              type="text"
                              value={heroForm.subtitle}
                              onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                              className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition"
                            />
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => updateSettings('hero', heroForm)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-xl text-xs mt-4"
                      >
                        Записать заголовки Hero
                      </button>
                    </div>

                    {/* Description Paragraph Blocks */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4 md:col-span-2">
                      <h3 className="font-extrabold text-base text-gray-900 border-b border-gray-100 pb-2.5">Секция &ldquo;О НАС&rdquo; (Главная)</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-400 mb-1">Текст введения</label>
                          <textarea
                            rows={3}
                            value={aboutForm.text}
                            onChange={(e) => setAboutForm({ ...aboutForm, text: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 mb-1">История центра</label>
                          <textarea
                            rows={3}
                            value={aboutForm.history}
                            onChange={(e) => setAboutForm({ ...aboutForm, history: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition resize-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Миссия центра</label>
                        <textarea
                          rows={2.5}
                          value={aboutForm.mission}
                          onChange={(e) => setAboutForm({ ...aboutForm, mission: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none transition resize-none"
                        />
                      </div>
                      <button
                        onClick={() => updateSettings('about', aboutForm)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-xl text-xs"
                      >
                        Записать изменения секции О Нас
                      </button>
                    </div>

                  </div>
                </div>
              )}
            </>
          )}Main Panel Container
        </main>

      </div>
    </div>
  );
}
