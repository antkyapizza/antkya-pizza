'use client';

import { Reveal } from './Reveal';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

export function Offers() {
  const { language } = useLanguage();

  return (
    <section id="offers" className="relative mx-auto max-w-6xl px-6 py-28" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Reveal>
        <span className="section-eyebrow">{t('offers.eyebrow', language)}</span>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t('offers.title', language)}</h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-14 glass rounded-3xl p-10 text-center">
          <p className="font-body text-xl leading-relaxed text-current/80">
            {t('offers.follow_text', language)}
          </p>
          <a
            href="#location"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-antakya-500 px-8 py-3 font-body text-sm font-semibold text-cream transition-transform hover:scale-105"
          >
            {t('offers.follow_cta', language)}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
