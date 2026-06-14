'use client';

import React, { useState } from 'react';
import { Star, MessageSquareCode, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Container from '../layout/Container';

export interface ReviewItem {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
}

interface ReviewsSectionProps {
  reviews: ReviewItem[];
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevReview = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : reviews.length - 1));
  };

  const nextReview = () => {
    setActiveIndex((prev) => (prev < reviews.length - 1 ? prev + 1 : 0));
  };

  if (reviews.length === 0) {
    return null;
  }

  const currentReview = reviews[activeIndex];

  return (
    <section id="reviews" className="py-24 bg-green-950 text-white relative overflow-hidden">
      {/* Background graphic decals */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-800/10 rounded-full pointer-events-none transform -translate-x-12 -translate-y-12" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-800/10 rounded-full pointer-events-none transform translate-x-12 translate-y-12" />

      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1.5">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400 animate-pulse" /> ОТЗЫВЫ РОДИТЕЛЕЙ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 font-sans text-white">
            Наши счастливые гости делятся эмоциями!
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Dynamic Reviews Testimonial Slider */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          {/* Big quotation layout indicator */}
          <div className="absolute -top-10 left-6 sm:left-12 text-green-800/60 font-serif text-8xl pointer-events-none">
            “
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-green-900/40 border border-green-800/30 rounded-3xl p-8 sm:p-12 relative flex flex-col items-center text-center shadow-xl select-text"
            >
              {/* Star ratings container */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < currentReview.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-green-800'
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-lg sm:text-xl font-sans font-light italic leading-relaxed text-gray-200 mb-8 max-w-2xl select-text">
                &ldquo;{currentReview.text}&rdquo;
              </blockquote>

              {/* Author / Info */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-800/80 border border-green-700 rounded-full flex items-center justify-center text-2xl shadow-inner select-none">
                  {currentReview.avatar || '👩'}
                </div>
                <div className="text-left">
                  <cite className="not-italic font-bold font-sans text-white block">
                    {currentReview.name}
                  </cite>
                  <span className="text-xs text-green-400 uppercase font-bold tracking-wider">
                    Семья именинника
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider control buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevReview}
              className="bg-green-900 border border-green-800 hover:bg-green-800 text-white p-3 rounded-full transition cursor-pointer select-none"
              aria-label="Предыдущий отзыв"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Slider Dots */}
            <div className="flex gap-2.5">
              {reviews.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActiveIndex(dotIdx)}
                  className={`w-2.5 h-2.5 rounded-full transition cursor-pointer select-none ${
                    activeIndex === dotIdx ? 'bg-amber-400' : 'bg-green-800 hover:bg-green-700'
                  }`}
                  aria-label={`Перейти к отзыву ${dotIdx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="bg-green-900 border border-green-800 hover:bg-green-800 text-white p-3 rounded-full transition cursor-pointer select-none"
              aria-label="Следующий отзыв"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </Container>
    </section>
  );
}
