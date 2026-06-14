'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BookingForm from './BookingForm';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultEventType?: string;
}

export default function BookingModal({ isOpen, onClose, defaultEventType }: BookingModalProps) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl z-10"
          >
            {/* Header image/banner decor */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-8 text-white relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full pointer-events-none transform translate-x-10 -translate-y-10" />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-1.5 transition cursor-pointer"
                aria-label="Закрыть"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-2xl font-bold font-sans">Забронировать праздник</h3>
              <p className="text-green-50/90 text-sm mt-1">Оставьте заявку, и мы организуем незабываемый день!</p>
            </div>

            {/* Scrollable form body */}
            <div className="max-h-[75vh] overflow-y-auto p-4 sm:p-6 bg-gray-50">
              <BookingForm onSuccess={onClose} defaultEventType={defaultEventType} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
