'use client';

import { MapPin, Phone, Mail, Clock3, MessageCircle } from 'lucide-react';
import { Reveal } from './Reveal';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

export function Location() {
  const { language } = useLanguage();

  const info = [
    { icon: MapPin, label: t('location.address', language), value: t('location.address_val', language) },
    { icon: Clock3, label: t('location.hours', language), value: t('location.hours_val', language) },
    { icon: Phone, label: t('location.phone', language), value: '0699 40 34 34 / 0550 95 59 62' },
    { icon: Mail, label: t('location.email', language), value: 'aymenouch42@icloud.com' },
  ];

  return (
    <section id="location" className="relative mx-auto max-w-6xl px-6 py-28" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Reveal>
        <span className="section-eyebrow">{t('location.eyebrow', language)}</span>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t('location.title', language)}</h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="glass h-full min-h-[380px] overflow-hidden rounded-3xl">
            <iframe
              title={t('location.map_title', language)}
              src="https://www.google.com/maps?q=3QG9+7FQ,Bordj+Bou+Arreridj,Algeria&output=embed"
              className="h-full min-h-[380px] w-full grayscale-[20%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="glass flex h-full flex-col justify-between rounded-3xl p-8">
            <div className="space-y-6">
              {info.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-antakya-500/15 text-antakya-500">
                    <item.icon size={18} />
                  </span>
                  <div>
                    <p className="font-body text-xs text-current/50">{item.label}</p>
                    {item.label === t('location.phone', language) ? (
                      <div className="flex flex-col gap-0.5">
                        <a href="tel:0699403434" className="font-body text-sm font-medium hover:text-antakya-500 transition-colors">0699 40 34 34</a>
                        <a href="tel:0550955962" className="font-body text-sm font-medium hover:text-antakya-500 transition-colors">0550 95 59 62</a>
                      </div>
                    ) : item.label === t('location.email', language) ? (
                      <a href={`mailto:${item.value}`} className="font-body text-sm font-medium hover:text-antakya-500 transition-colors">{item.value}</a>
                    ) : (
                      <p className="font-body text-sm font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <MagneticButton href="tel:0699403434" className="mt-8 w-full">
              <Phone size={18} /> {t('location.call', language)}
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
