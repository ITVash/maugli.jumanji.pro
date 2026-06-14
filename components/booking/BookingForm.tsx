'use client';

import React, { useState } from 'react';
import { Calendar, User, Phone, Tag, MessageSquare, CheckCircle, Loader2 } from 'lucide-react';

interface BookingFormProps {
  onSuccess?: () => void;
  defaultEventType?: string;
}

const EVENT_TYPES = [
  'День Рождения 🎉',
  'Аренда всего зала 🏰',
  'Услуги аниматоров (Выезд) 🎭',
  'Квест «Джуманджи» 🦁',
  'Творческий мастер-класс 🎨',
  'Выпускной или классный час 🎓',
  'Семейный визит / Другое ✨'
];

export default function BookingForm({ onSuccess, defaultEventType }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    eventType: defaultEventType || EVENT_TYPES[0],
    comment: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      setError('Пожалуйста, заполните имя, телефон и выберите дату праздника');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        if (onSuccess) {
          setTimeout(() => {
            onSuccess();
          }, 2000);
        }
      } else {
        setError(data.error || 'Произошла ошибка при бронировании');
      }
    } catch (err) {
      setError('Не удалось отправить форму. Проверьте соединение с интернетом.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-10 px-4 text-center bg-green-50 rounded-xl border border-green-200">
        <CheckCircle className="w-16 h-16 text-green-600 mb-4 animate-bounce" />
        <h3 className="text-2xl font-bold font-sans text-green-800 mb-2">Ура! Праздник забронирован!</h3>
        <p className="text-green-700 max-w-md">
          Мы получили вашу заявку. Наш координатор праздников свяжется с вами по номеру <strong className="font-semibold">{formData.phone}</strong> в течение 10-15 минут, чтобы обсудить все детали приключения!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xl">
      {error && (
        <div className="p-3 text-sm text-red-700 bg-red-50 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
          <User className="w-4 h-4 text-green-600" />
          Ваше имя *
        </label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Светлана (мама именинника)"
          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-4 py-3 text-gray-800 outline-none transition"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
          <Phone className="w-4 h-4 text-green-600" />
          Номер телефона *
        </label>
        <input
          type="tel"
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
          placeholder="+380 (071) XXX-XX-XX"
          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-4 py-3 text-gray-800 outline-none transition"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-green-600" />
            Дата приключения *
          </label>
          <input
            type="date"
            name="date"
            required
            min={new Date().toISOString().split('T')[0]}
            value={formData.date}
            onChange={handleChange}
            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-4 py-3 text-gray-800 outline-none transition cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-green-600" />
            Что планируем?
          </label>
          <select
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-4 py-3 text-gray-800 outline-none transition cursor-pointer"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-green-600" />
          Пожелания или комментарии
        </label>
        <textarea
          name="comment"
          rows={3}
          value={formData.comment}
          onChange={handleChange}
          placeholder="Например: Любим Человека-Паука, будет 12 ребят, возраст 7-8 лет..."
          className="w-full bg-gray-50 border border-gray-200 focus:border-green-500 rounded-xl px-4 py-3 text-gray-800 outline-none transition resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-amber-500/20 transform hover:-translate-y-0.5 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:transform-none"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Отправляем...
          </>
        ) : (
          'Отправить заявку в Джунгли 🌴'
        )}
      </button>
      <p className="text-center text-xs text-gray-400">
        * Нажимая на кнопку, вы соглашаетесь на обработку персональных данных для связи.
      </p>
    </form>
  );
}
