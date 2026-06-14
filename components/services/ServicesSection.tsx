'use client';

import React from 'react';
import Container from '../layout/Container';
import ServiceCard, { Service } from './ServiceCard';

interface ServicesSectionProps {
  services: Service[];
  onBook: (serviceTitle: string) => void;
}

export default function ServicesSection({ services, onBook }: ServicesSectionProps) {
  // Only display active services
  const activeServices = services.filter((s) => s.isActive);

  return (
    <section id="services" className="py-24 bg-gray-50 relative">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1">
            🎈 НАШИ УСЛУГИ И ЦЕНЫ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 font-sans">
            Устройте яркое торжество вашему ребенку!
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto font-sans text-sm sm:text-base">
            Выберите готовую интерактивную программу, закажите аниматора на выезд или забронируйте всё пространство центра для грандиозного закрытого приключения.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeServices.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              onBook={onBook} 
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
