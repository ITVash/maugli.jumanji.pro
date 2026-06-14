'use client';

import React from 'react';
import { MapPin, Phone, MessageSquare, Send, Mail, Clock, HelpCircle } from 'lucide-react';
import Container from '../layout/Container';
import YandexMap from './YandexMap';

export interface ContactData {
  address: string;
  phone: string;
  telegram: string;
  vk: string;
  email: string;
  workingHours: string;
}

interface ContactSectionProps {
  contacts: ContactData;
}

export default function ContactSection({ contacts }: ContactSectionProps) {
  return (
    <section id="contacts" className="py-24 bg-white relative">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1">
            📞 НАШИ КОНТАКТЫ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 font-sans">
            Ждем вас в гостях в мире приключений!
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-6 font-sans">
                Свяжитесь с нами удобным способом
              </h3>
              <p className="text-gray-500 font-sans text-sm sm:text-base mb-8">
                Есть вопросы по ценам, программам или свободным датам? Напишите нам в мессенджеры или позвоните. Мы всегда рады проконсультировать подробно и посоветовать лучший сценарий.
              </p>

              {/* Informational rows */}
              <div className="space-y-5">
                {/* Row 1: Address */}
                <div className="flex gap-4">
                  <div className="w-11 h-11 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-sans">Адрес центра</h4>
                    <address className="not-italic text-gray-700 font-medium font-sans text-sm sm:text-base mt-0.5 relative select-text">
                      {contacts.address}
                    </address>
                  </div>
                </div>

                {/* Row 2: Phone */}
                <div className="flex gap-4">
                  <div className="w-11 h-11 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-sans">Телефон</h4>
                    <a
                      href={`tel:${contacts.phone}`}
                      className="text-gray-700 font-bold hover:text-green-600 transition font-sans text-sm sm:text-base mt-0.5 block select-text"
                    >
                      {contacts.phone}
                    </a>
                  </div>
                </div>

                {/* Row 3: Hours */}
                <div className="flex gap-4">
                  <div className="w-11 h-11 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-sans">Часы работы</h4>
                    <p className="text-gray-700 font-medium font-sans text-sm sm:text-base mt-0.5 select-text">
                      {contacts.workingHours}
                    </p>
                  </div>
                </div>

                {/* Row 4: Email */}
                {contacts.email && (
                  <div className="flex gap-4">
                    <div className="w-11 h-11 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-sans">E-mail</h4>
                      <a
                        href={`mailto:${contacts.email}`}
                        className="text-gray-700 font-medium hover:text-green-600 transition font-sans text-sm sm:text-base mt-0.5 block select-text"
                      >
                        {contacts.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Social Media Link Buttons */}
            <div className="border-t border-gray-100 pt-8 mt-6">
              <h4 className="text-sm font-bold text-gray-800 mb-4 font-sans">Мы в социальных сетях</h4>
              <div className="flex flex-wrap gap-3">
                {/* VK */}
                <a
                  href={`https://${contacts.vk}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-blue-550 bg-[#4C75A3] hover:bg-[#3D5E83] text-white font-bold text-sm rounded-xl transition flex items-center gap-2 cursor-pointer shadow-md shadow-[#4C75A3]/10 text-center select-none"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  ВКонтакте
                </a>

                {/* Telegram */}
                <a
                  href={`https://t.me/${contacts.telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#229ED9] hover:bg-[#1E8BBB] text-white font-bold text-sm rounded-xl transition flex items-center gap-2 cursor-pointer shadow-md shadow-[#229ED9]/10 text-center select-none"
                >
                  <Send className="w-4 h-4 fill-white" />
                  Telegram
                </a>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 h-full min-h-[400px]">
            <YandexMap address={contacts.address} />
          </div>
        </div>
      </Container>
    </section>
  );
}
