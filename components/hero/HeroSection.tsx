'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, MapPin, Phone } from 'lucide-react';
import HeroVideo from './HeroVideo';
import Container from '../layout/Container';

interface HeroSectionProps {
  onOpenBooking: () => void;
  title: string;
  subtitle: string;
  ctaText: string;
  contacts?: { phone: string; address: string };
}

export default function HeroSection({ onOpenBooking, title, subtitle, ctaText, contacts }: HeroSectionProps) {
  const scrollToAbout = () => {
    const section = document.getElementById('about');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
      {/* Background Video & Overlays */}
      <HeroVideo />

      {/* Floating Jungle Leaves & Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Floating leaf 1 */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [12, 18, 12],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-10 md:left-24 text-6xl opacity-35 filter blur-[1px]"
        >
          🌿
        </motion.div>

        {/* Floating leaf 2 */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1/4 right-10 md:right-32 text-7xl opacity-30 filter blur-[2px]"
        >
          🌴
        </motion.div>

        {/* Sparkle star */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/3 right-1/4 text-yellow-400 opacity-60 text-2xl"
        >
          ✨
        </motion.div>

        {/* Lion emoji/vibe */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 right-12 text-5xl opacity-20 hidden md:block"
        >
          🦁
        </motion.div>
      </div>

      {/* Hero Content */}
      <Container className="relative z-20 text-center select-text text-white">
        {/* Little badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/40 text-green-300 font-medium text-sm mb-6 uppercase tracking-wider backdrop-blur-sm mt-10 sm:mt-0"
        >
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          В ДНР и Донецке
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight font-sans text-white drop-shadow-xl max-w-4xl mx-auto leading-tight"
        >
          {title.split(' Джуманджи')[0]}{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-amber-400 drop-shadow-none">
            Джуманджи
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-200 font-sans max-w-2xl mx-auto drop-shadow-md font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-lg shadow-amber-500/25 transform hover:-translate-y-1 transition text-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            {ctaText} 🌴
          </button>
          
          <button
            onClick={scrollToAbout}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 backdrop-blur-sm transform hover:-translate-y-1 transition text-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-5 h-5 text-green-400" />
            Узнать больше
          </button>
        </motion.div>

        {/* Minimal Hero Contacts bar */}
        {contacts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-300 border-t border-white/10 pt-8"
          >
            <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
              <MapPin className="w-4 h-4 text-green-400" />
              <span>{contacts.address}</span>
            </div>
            <a
              href={`tel:${contacts.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition bg-black/20 px-3 py-1.5 rounded-full border border-white/5"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{contacts.phone}</span>
            </a>
          </motion.div>
        )}
      </Container>

      {/* Decorative Wave bottom */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
    </section>
  );
}
