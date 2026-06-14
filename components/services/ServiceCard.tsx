'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Clock, Users, ArrowRight } from 'lucide-react';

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

interface ServiceCardProps {
  service: Service;
  onBook: (serviceTitle: string) => void;
}

export default function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between group"
    >
      {/* Service Image Container */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transform group-hover:scale-105 duration-500 select-nonepointer-events-none"
        />
        {/* Transparent dark overlay on hover */}
        <div className="absolute inset-0 bg-green-950/10 group-hover:bg-green-950/20 transition-all duration-300" />
        
        {/* Dynamic price tag */}
        <div className="absolute bottom-4 left-4 bg-amber-500 text-white font-bold px-4 py-1.5 rounded-full text-sm shadow-md">
          от {service.price.toLocaleString()} ₽
        </div>
      </div>

      {/* Content wrapper */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Service specs badges */}
          <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-500 mb-3.5">
            <span className="flex items-center gap-1 bg-gray-100 px-2.5 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-green-600" />
              {service.duration}
            </span>
            <span className="flex items-center gap-1 bg-gray-100 px-2.5 py-1 rounded-full">
              <Users className="w-3.5 h-3.5 text-amber-500" />
              {service.ageGroup}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-extrabold text-xl text-gray-900 font-sans group-hover:text-green-600 transition mb-3 leading-snug">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-4 leading-relaxed font-sans mb-6">
            {service.description}
          </p>
        </div>

        {/* Dynamic booking action button */}
        <button
          onClick={() => onBook(service.title)}
          className="w-full py-3 px-4 bg-green-50 hover:bg-green-600 hover:text-white text-green-700 font-bold rounded-xl transition duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          Узнать свободные даты
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 duration-300" />
        </button>
      </div>
    </motion.div>
  );
}
