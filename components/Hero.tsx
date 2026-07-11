'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Flame, UtensilsCrossed } from 'lucide-react';
import Image from 'next/image';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';
import { IMAGES } from '@/lib/images';

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.smoke-puff', {
        y: -140,
        opacity: 0,
        duration: 6,
        ease: 'power1.out',
        stagger: { each: 1.4, repeat: -1 },
      });

      const onMove = (e: MouseEvent) => {
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX / innerWidth - 0.5) * 20;
        const y = (e.clientY / innerHeight - 0.5) * 20;
        gsap.to('.parallax-bg', { x, y, duration: 1.2, ease: 'power2.out' });
      };
      window.addEventListener('mousemove', onMove);
      return () => window.removeEventListener('mousemove', onMove);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const isArabic = language === 'ar';

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-br from-white via-amber-50 to-orange-50 dark:from-ember-950 dark:via-ember-900 dark:to-ember-800"
    >
      {/* animated gradient background */}
      <div className="parallax-bg absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(76,122,87,0.15),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(198,146,63,0.1),transparent_50%)] bg-[length:200%_200%] animate-gradient-shift dark:bg-[radial-gradient(circle_at_20%_20%,rgba(76,122,87,0.35),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(198,146,63,0.25),transparent_50%)]" />
        <div className="noise-layer" />
      </div>

      {/* smoke - hidden in light mode */}
      <div ref={smokeRef} className="pointer-events-none absolute left-1/2 top-1/3 -z-0 hidden h-64 w-64 -translate-x-1/2 dark:block">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="smoke-puff absolute inline-block h-20 w-20 rounded-full bg-cream/10 blur-2xl"
            style={{ left: `${i * 18}%`, bottom: 0, opacity: 0.5 }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-28 lg:grid-cols-2 lg:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-char dark:text-cream"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <span className="section-eyebrow text-antakya-600 dark:text-antakya-300">
            {t('hero.eyebrow', language)}
          </span>
          <h1 className="mt-4 text-balance font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl text-char dark:text-cream">
            {language === 'ar' ? (
              <>
                بيتزا تُخبز
                <br />
                <span className="text-antakya-500 dark:text-antakya-300">بشغف عائلي.</span>
              </>
            ) : (
              <>
                Pizza Baked
                <br />
                <span className="text-antakya-500 dark:text-antakya-300">with Family Passion.</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-md font-body text-base text-char/70 dark:text-cream/70">
            {t('hero.description', language)}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="#location">
              <UtensilsCrossed size={18} />
              {t('hero.cta.order', language)}
            </MagneticButton>
            <MagneticButton href="#menu" variant="ghost" className="text-char dark:text-cream">
              <Flame size={18} />
              {t('hero.cta.menu', language)}
            </MagneticButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative h-[420px] sm:h-[520px] lg:h-[620px] overflow-hidden rounded-2xl shadow-2xl"
        >
          <Image
            src={IMAGES.hero}
            alt="Antakya Pizza"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-char/40 dark:text-cream/40"
      >
        {t('hero.scroll', language)}
      </motion.div>
    </section>
  );
}
