'use client';

import React, { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Container from '../layout/Container';
import NewsCard, { NewsItem } from './NewsCard';

interface NewsSectionProps {
  news: NewsItem[];
}

export default function NewsSection({ news }: NewsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  // Filter only published ones
  const publishedNews = news.filter((item) => item.published);

  return (
    <section id="news" className="py-24 bg-white relative">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1">
            📰 БЛОГ И НОВОСТИ ЦЕНТРА
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 font-sans">
            Узнавайте первыми о наших приключениях!
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 font-sans text-sm sm:text-base">
            Анонсы тематических вечеринок, новые игровые зоны, скидки, секреты идеальных праздников и полезные статьи для родителей в Донецке.
          </p>
        </div>

        {/* News Grid */}
        {publishedNews.length === 0 ? (
          <div className="text-center py-12 text-gray-400 font-sans">
            Здесь пока нет новостей, но скоро они появятся!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publishedNews.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                onReadMore={(article) => setSelectedArticle(article)}
              />
            ))}
          </div>
        )}
      </Container>

      {/* Article Detail Reading Overlay Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition z-20 cursor-pointer"
                aria-label="Закрыть"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Image */}
              <div className="relative h-64 sm:h-72 w-full">
                <img
                  src={selectedArticle.coverImage}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover select-nonepointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Embedded details on background */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-green-300 font-medium font-sans mb-1.5">
                    <Calendar className="w-4 h-4 text-green-400" />
                    <span>
                      {new Date(selectedArticle.createdAt).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-sans leading-snug drop-shadow-md">
                    {selectedArticle.title}
                  </h3>
                </div>
              </div>

              {/* Text content container */}
              <div className="max-h-[50vh] overflow-y-auto p-6 sm:p-8 space-y-4">
                <p className="text-gray-700 leading-relaxed font-sans whitespace-pre-wrap select-text text-sm sm:text-base">
                  {selectedArticle.content}
                </p>
              </div>

              {/* Decorative button */}
              <div className="border-t border-gray-100 p-4 bg-gray-50 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-xl transition cursor-pointer"
                >
                  Понятно 🌟
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
