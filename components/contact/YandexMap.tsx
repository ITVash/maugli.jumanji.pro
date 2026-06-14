'use client';

import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface YandexMapProps {
  address: string;
}

export default function YandexMap({ address }: YandexMapProps) {
  // Construct dynamic routing link in Yandex Maps to Krasnoznamenskaya, Donetsk
  const yandexRouteUrl = `https://yandex.ru/maps/?rtext=~48.044203,38.145988&rtt=auto&z=16`;

  return (
    <div className="w-full h-full min-h-[350px] bg-gray-100 rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative group flex flex-col justify-between">
      {/* Dynamic Embedded Yandex Map Iframe 48.044203, 38.145988 */}
      <iframe
        src="https://yandex.ru/map-widget/v1/?ll=38.145988%2C48.044203&z=16&pt=38.145988%2C48.044203%2Cpm2grm"
        width="100%"
        height="100%"
        allowFullScreen={true}
        title="Джуманджи на Яндекс Картах"
        className="w-full h-full min-h-[300px] border-none select-none pointer-events-auto filter saturate-110"
      />

      {/* Floating CTA control panel overlay */}
      <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-gray-100 shadow-xl z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex gap-2.5 items-start">
          <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center text-green-600 shrink-0 mt-0.5">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm leading-tight">Мы на карте</h4>
            <p className="text-xs text-gray-500 mt-0.5">{address}</p>
          </div>
        </div>

        <a
          href={yandexRouteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl shadow-md transition duration-300 flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
        >
          <Navigation className="w-4 h-4 fill-white" />
          Построить маршрут
        </a>
      </div>
    </div>
  );
}
