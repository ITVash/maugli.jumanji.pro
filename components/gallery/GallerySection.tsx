'use client';

import React, { useState } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Container from '../layout/Container';

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  categoryId: string;
}

export interface GalleryCategory {
  id: string;
  name: string;
}

interface GallerySectionProps {
  images: GalleryItem[];
  categories: GalleryCategory[];
}

export default function GallerySection({ images, categories }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter images based on active category
  const filteredImages = activeCategory === 'all'
    ? images
    : images.filter((img) => img.categoryId === activeCategory);

  const openLightbox = (imgId: string) => {
    const idx = filteredImages.findIndex((item) => item.id === imgId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    } else if (lightboxIndex !== null) {
      setLightboxIndex(filteredImages.length - 1); // loop back
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex < filteredImages.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    } else {
      setLightboxIndex(0); // loop back
    }
  };

  return (
    <section id="gallery" className="py-24 bg-gray-50 relative">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-green-600 font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1">
            <Camera className="w-4 h-4 text-amber-500 animate-pulse" /> НАША ФОТОГАЛЕРЕЯ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 font-sans">
            Яркие моменты настоящих праздников
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 font-sans text-sm sm:text-base">
            Загляните за кулисы нашего развлекательного центра: искренние улыбки детей, профессиональные декорации, гигантские шоу-программы и наши активные игровые зоны.
          </p>
        </div>

        {/* Filter Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer select-none ${
                activeCategory === cat.id
                  ? 'bg-green-600 text-white shadow-md shadow-green-600/10'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Layout */}
        {filteredImages.length === 0 ? (
          <div className="text-center py-16 text-gray-400 font-sans">
            В этой категории пока нет фотографий.
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => openLightbox(img.id)}
                  className="relative group rounded-2xl overflow-hidden aspect-4/3 bg-gray-200 border border-gray-100 shadow-sm cursor-pointer"
                >
                  <img
                    src={img.image}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover transform scale-102 group-hover:scale-108 transition duration-500 select-nonepointer-events-none"
                  />
                  {/* Elegant overlay on hover */}
                  <div className="absolute inset-0 bg-green-950/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center flex-col p-4 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                    <ZoomIn className="w-8 h-8 text-white mb-2 transform scale-75 group-hover:scale-100 transition duration-300" />
                    <p className="text-white font-bold text-center text-sm font-sans truncate w-full px-2">
                      {img.title}
                    </p>
                    <span className="text-green-300 text-xs mt-1 bg-green-900/40 px-2 py-0.5 rounded-full font-medium">
                      {categories.find(c => c.id === img.categoryId)?.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div id="lightbox-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 select-none">
            {/* Close touch trigger */}
            <div className="absolute inset-0 cursor-default" onClick={() => setLightboxIndex(null)} />

            {/* Top Bar with Description and Close Button */}
            <div className="absolute top-0 inset-x-0 p-4 bg-gradient-to-b from-black/80 to-transparent text-white flex items-center justify-between z-10">
              <span className="font-sans text-sm sm:text-base opacity-90 max-w-[70%] truncate font-medium">
                {filteredImages[lightboxIndex].title}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition cursor-pointer"
                aria-label="Закрыть"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition z-10 cursor-pointer hidden sm:block"
              aria-label="Предыдущее фото"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Active image container with simple Framer Motion swipe transition */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-full max-h-[80vh] z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[lightboxIndex].image}
                alt={filteredImages[lightboxIndex].title}
                className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl select-none"
              />
            </motion.div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition z-10 cursor-pointer hidden sm:block"
              aria-label="Следующее фото"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Dot indicator and swipe control helpful tag for mobile */}
            <div className="absolute bottom-6 inset-x-0 text-center text-white/60 text-xs font-sans">
              Фото {lightboxIndex + 1} из {filteredImages.length}
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
