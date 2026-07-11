'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { Reveal } from './Reveal';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

function StatCounter({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1200, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, value]);
  return (
    <span className="font-display text-4xl">
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  const { language } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: 12, suffix: '+', label: t('about.stat1', language) },
    { value: 48, suffix: 'k', label: t('about.stat2', language) },
    { value: 1, suffix: '', label: t('about.stat3', language) },
    { value: 98, suffix: '%', label: t('about.stat4', language) },
  ];

  return (
    <section id="about" ref={ref} className="relative mx-auto max-w-6xl px-6 py-28" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem]">
            <Image
              src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=1000&auto=format&fit=crop"
              alt="فريق مطبخ أنطاكيا"
              fill
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="section-eyebrow">{t('about.eyebrow', language)}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t('about.title', language)}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 font-body leading-relaxed text-current/70">
              {t('about.desc', language)}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.15 + i * 0.05}>
                <div>
                  <StatCounter value={stat.value} suffix={stat.suffix} active={inView} />
                  <p className="mt-1 font-body text-xs text-current/50">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
