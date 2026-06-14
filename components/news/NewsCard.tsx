'use client';

import React from 'react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  published: boolean;
  createdAt: string;
}

interface NewsCardProps {
  item: NewsItem;
  onReadMore: (item: NewsItem) => void;
}

export default function NewsCard({ item, onReadMore }: NewsCardProps) {
  const formattedDate = new Date(item.createdAt).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 15 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group cursor-pointer"
      onClick={() => onReadMore(item)}
    >
      <div className="relative h-52 sm:h-56 overflow-hidden">
        <img
          src={item.coverImage}
          alt={item.title}
          className="w-full h-full object-cover transform group-hover:scale-105 duration-500 select-nonepointer-events-none"
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Created Date */}
          <div className="flex items-center gap-1.5 text-xs text-gray-400 font-sans mb-3 font-medium">
            <Calendar className="w-3.5 h-3.5 text-green-600" />
            <span>{formattedDate}</span>
          </div>

          {/* Heading */}
          <h3 className="font-extrabold text-lg text-gray-900 font-sans leading-snug group-hover:text-green-600 transition mb-2">
            {item.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-gray-500 font-sans line-clamp-3 leading-relaxed mb-4">
            {item.excerpt}
          </p>
        </div>

        {/* Read More Link Trigger */}
        <div className="inline-flex items-center gap-1 text-sm font-bold text-green-700 hover:text-green-800 transition">
          Читать статью
          <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
        </div>
      </div>
    </motion.div>
  );
}
