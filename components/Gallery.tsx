'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Reveal } from './Reveal';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop', span: 'row-span-2' },
  { src: 'https://images.unsplash.com/photo-1571066811602-716837d681de?q=80&w=800&auto=format&fit=crop', span: '' },
  { src: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=800&auto=format&fit=crop', span: '' },
  { src: 'https://images.unsplash.com/photo-1548365328-9f547fb0953b?q=80&w=800&auto=format&fit=crop', span: 'row-span-2' },
  { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop', span: '' },
  { src: 'https://images.unsplash.com/photo-1600628421066-f6bda6a7b976?q=80&w=800&auto=format&fit=crop', span: '' },
];

export function Gallery() {
  const { language } = useLanguage();

  return (
    <section id="gallery" className="relative mx-auto max-w-6xl px-6 py-28" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Reveal>
        <span className="section-eyebrow">{t('gallery.eyebrow', language)}</span>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t('gallery.title', language)}</h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 [grid-auto-rows:180px]">
        {IMAGES.map((img, i) => (
          <Reveal key={img.src} delay={i * 0.06} className={img.span}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="relative h-full w-full overflow-hidden rounded-3xl"
            >
              <Image
                src={img.src}
                alt="لحظة من مطعم أنطاكيا"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity hover:opacity-100" />
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
