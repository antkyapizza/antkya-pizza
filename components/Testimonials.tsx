'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

export function Testimonials() {
  const { language } = useLanguage();
  const [index, setIndex] = useState(0);

  const reviews = [
    { name: t('testimonials.rev1.name', language), text: t('testimonials.rev1.text', language), avatar: 'A' },
    { name: t('testimonials.rev2.name', language), text: t('testimonials.rev2.text', language), avatar: 'S' },
    { name: t('testimonials.rev3.name', language), text: t('testimonials.rev3.text', language), avatar: 'L' },
    { name: t('testimonials.rev4.name', language), text: t('testimonials.rev4.text', language), avatar: 'A' },
    { name: t('testimonials.rev5.name', language), text: t('testimonials.rev5.text', language), avatar: 'F' },
  ];

  useEffect(() => {
    const interval = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 4500);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section className="relative overflow-hidden bg-antakya-900/5 py-28" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <span className="section-eyebrow">{t('testimonials.eyebrow', language)}</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t('testimonials.title', language)}</h2>
        </Reveal>

        <div className="relative mt-14 h-64">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass absolute inset-0 flex flex-col items-center justify-center rounded-3xl p-10"
            >
              <div className="flex gap-1 text-crust-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 max-w-lg font-body text-lg leading-relaxed">
                {reviews[index].text}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-antakya-500 font-display text-cream">
                  {reviews[index].avatar}
                </span>
                <span className="font-body text-sm font-semibold">{reviews[index].name}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-8 bg-antakya-500' : 'w-1.5 bg-current/20'
              }`}
              aria-label={`الانتقال إلى التقييم ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
