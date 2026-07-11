'use client';

import { motion } from 'framer-motion';
import { Wheat, Truck, ChefHat, Leaf, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

export function WhyChooseUs() {
  const { language } = useLanguage();

  const items = [
    { icon: Leaf, title: t('why.item1.title', language), desc: t('why.item1.desc', language) },
    { icon: Truck, title: t('why.item2.title', language), desc: t('why.item2.desc', language) },
    { icon: Wheat, title: t('why.item3.title', language), desc: t('why.item3.desc', language) },
    { icon: ChefHat, title: t('why.item4.title', language), desc: t('why.item4.desc', language) },
    { icon: ShieldCheck, title: t('why.item5.title', language), desc: t('why.item5.desc', language) },
  ];

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Reveal>
        <span className="section-eyebrow">{t('why.eyebrow', language)}</span>
        <h2 className="mt-3 max-w-xl font-display text-4xl sm:text-5xl">
          {t('why.title', language)}
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="glass group h-full rounded-3xl p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-antakya-500/15 text-antakya-500 transition-colors group-hover:bg-antakya-500 group-hover:text-cream">
                <item.icon size={22} />
              </div>
              <h3 className="mt-5 font-display text-lg">{item.title}</h3>
              <p className="mt-2 font-body text-sm text-current/60">{item.desc}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
