'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Reveal } from './Reveal';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

export function FeaturedPizza() {
  const { language } = useLanguage();

  return (
    <section id="featured" className="relative overflow-hidden bg-ember-950 py-32 text-cream" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="noise-layer" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(76,122,87,0.25),transparent_60%)]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="pointer-events-none absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 rounded-full bg-cream/10 blur-2xl"
                animate={{ y: [-10, -120], opacity: [0.5, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: i * 1.6, ease: 'easeOut' }}
              />
            ))}
            <motion.div
              initial={{ scale: 0.85, rotate: -6, opacity: 0 }}
              whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full w-full overflow-hidden rounded-full shadow-glow-gold"
            >
              <Image
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop"
                alt="بيتزا أنطاكيا المميزة"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="section-eyebrow">{t('featured.eyebrow', language)}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t('featured.title', language)}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md font-body text-cream/70">
              {t('featured.description', language)}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8">
              <MagneticButton href="#menu">{t('featured.button', language)}</MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
