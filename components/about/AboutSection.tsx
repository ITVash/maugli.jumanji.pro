'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Crown, Heart, Landmark, Target, Award } from 'lucide-react';
import Container from '../layout/Container';

interface Advantage {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface AboutSectionProps {
  text: string;
  history: string;
  mission: string;
  advantages: Advantage[];
}

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Shield: Shield,
  Sparkles: Sparkles,
  Crown: Crown,
  Heart: Heart,
};

export default function AboutSection({ text, history, mission, advantages }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 bg-white relative">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-green-600 font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1"
          >
            🌿 О НАШЕМ ЦЕНТРЕ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 font-sans"
          >
            Добро пожаловать в загадочный мир джунглей!
          </motion.h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Core Description of About */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-gray-700 leading-relaxed font-sans"
          >
            <p className="text-lg font-medium text-green-700 select-text">
              {text}
            </p>
            <div className="flex gap-4 p-5 bg-green-50/60 rounded-2xl border border-green-100">
              <Landmark className="w-8 h-8 text-green-600 shrink-0" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Итак...</h4>
                <p className="text-sm text-gray-600">{history}</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 bg-amber-50/60 rounded-2xl border border-amber-100">
              <Target className="w-8 h-8 text-amber-500 shrink-0" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">А еще...</h4>
                <p className="text-sm text-gray-600">{mission}</p>
              </div>
            </div>
          </motion.div>

          {/* Gorgeous graphic stack or image container */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[380px] sm:h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl group"
          >
            <img
              src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800&auto=format&fit=crop"
              alt="Игровая площадка Джуманджи"
              className="w-full h-full object-cover transform group-hover:scale-105 duration-700 select-nonepointer-events-none"
            />
            {/* Visual overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white bg-green-600/90 backdrop-blur-sm px-6 py-4 rounded-2xl border border-green-400/20 max-w-sm">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span className="font-semibold text-lg">Более 8 лет в ДНР</span>
              </div>
              <p className="text-xs text-white/95 mt-1">Организуем лучшие детские праздники и приключения в Харцызске</p>
            </div>
          </motion.div>
        </div>

        {/* Advantages Cards Grid */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 font-sans">Почему выбирают именно «Джуманджи»?</h3>
            <p className="text-gray-500 mt-2">Каждая деталь в нашем центре продумана для максимального комфорта и радости</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, idx) => {
              const IconComponent = iconMap[adv.icon] || Sparkles;
              return (
                <motion.div
                  key={adv.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-gray-50 border border-gray-100 p-6 sm:p-8 rounded-2xl hover:bg-green-600 hover:text-white hover:shadow-xl transition-all duration-300 group outline-none"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-white/20 group-hover:text-white transition">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg text-gray-900 group-hover:text-white mb-2 font-sans">
                    {adv.title}
                  </h4>
                  <p className="text-sm text-gray-500 group-hover:text-green-50 leading-relaxed font-sans">
                    {adv.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
