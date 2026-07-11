'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from './Reveal';
import { MENU_DATA, type MenuItem } from '@/data/menu';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function Menu() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('pizza');
  // State to track selected sizes for items with multiple prices
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const activeSection = MENU_DATA.find((sec) => sec.id === activeTab) || MENU_DATA[0];

  const handleSizeChange = (itemId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: size }));
  };

  return (
    <section id="menu" className="relative mx-auto max-w-6xl px-6 py-28" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Reveal>
        <span className="section-eyebrow">{t('menu.eyebrow', language)}</span>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t('menu.title', language)}</h2>
      </Reveal>

      {/* Tabs */}
      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-3">
          {MENU_DATA.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveTab(sec.id)}
              className={cn(
                'flex items-center gap-2 rounded-full border px-6 py-2.5 font-body text-sm transition-all',
                activeTab === sec.id
                  ? 'border-antakya-500 bg-antakya-500 text-cream shadow-glow-green'
                  : 'border-current/15 text-current/70 hover:border-antakya-500/50'
              )}
            >
              <span className="text-base">{sec.icon}</span>
              <span>{sec.title[language]}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* Menu content */}
      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {activeSection.subSections.map((sub, sIdx) => (
              <div key={sub.id} className="mb-14">
                <Reveal delay={sIdx * 0.05}>
                  <h3 className="font-display text-2xl mt-12 pb-3 border-b border-current/10 mb-8 text-antakya-600 dark:text-antakya-400">
                    {sub.title[language]}
                  </h3>
                </Reveal>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {sub.items.map((item, i) => {
                    const hasMultiplePrices = !!item.prices;
                    const sizeOptions = hasMultiplePrices ? Object.keys(item.prices!) : [];
                    const defaultSize = sizeOptions[0] || '';
                    const selectedSize = selectedSizes[item.id] || defaultSize;
                    const priceToShow = hasMultiplePrices
                      ? item.prices![selectedSize]
                      : item.price;

                    const displayPrice = priceToShow === '—' ? t('menu.unclear_price', language) : priceToShow;

                    return (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: i * 0.03 }}
                        whileHover={{ y: -6 }}
                        className="glass group overflow-hidden rounded-3xl flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative h-52 w-full overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.name[language]}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {item.badge && (
                              <span className="absolute right-4 top-4 rounded-full bg-crust-500 px-3 py-1 text-xs font-semibold text-char">
                                {item.badge[language]}
                              </span>
                            )}
                          </div>
                          <div className="p-6">
                            <div className="flex items-start justify-between gap-3">
                              <h4 className="font-display text-lg">{item.name[language]}</h4>
                              <span className="whitespace-nowrap font-body text-sm font-semibold text-antakya-500 dark:text-antakya-400">
                                {displayPrice}
                              </span>
                            </div>
                            {item.desc && (
                              <p className="mt-2 font-body text-xs text-current/60 leading-relaxed">
                                {item.desc[language]}
                              </p>
                            )}

                            {/* Size selector */}
                            {hasMultiplePrices && (
                              <div className="mt-4">
                                <p className="text-[11px] font-body text-current/40 mb-1.5">
                                  {t('menu.sizes', language)}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {sizeOptions.map((sz) => (
                                    <button
                                      key={sz}
                                      onClick={() => handleSizeChange(item.id, sz)}
                                      className={cn(
                                        'rounded-md px-2.5 py-1 font-body text-xs transition-all border',
                                        selectedSize === sz
                                          ? 'border-antakya-500 bg-antakya-500 text-cream'
                                          : 'border-current/10 text-current/60 hover:border-current/30'
                                      )}
                                    >
                                      {sz}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Supplements */}
            {activeSection.supplements && activeSection.supplements.length > 0 && (
              <div className="mt-16 pt-8 border-t border-current/10">
                <h3 className="font-display text-2xl mb-8 text-antakya-600 dark:text-antakya-400">
                  {t('menu.supplements', language)}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {activeSection.supplements.map((suppGroup, sIdx) => (
                    <div key={sIdx} className="glass rounded-3xl p-6">
                      <h4 className="font-display text-lg mb-4 text-antakya-500 border-b pb-2 border-current/5">
                        {suppGroup.title[language]}
                      </h4>
                      <div className="space-y-3.5">
                        {suppGroup.items.map((supp, idx) => {
                          const hasVariants = !!supp.prices;
                          return (
                            <div key={idx} className="flex items-center justify-between text-sm border-b border-dashed border-current/5 pb-2">
                              <span className="font-body text-current/80">{supp.name[language]}</span>
                              {hasVariants ? (
                                <div className="flex gap-4">
                                  {Object.entries(supp.prices!).map(([sz, pr]) => (
                                    <span key={sz} className="font-body text-xs">
                                      <span className="text-current/40 mr-1">{sz}:</span>
                                      <span className="font-semibold text-antakya-500">{pr}</span>
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <span className="font-body font-semibold text-antakya-500">{supp.price}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
