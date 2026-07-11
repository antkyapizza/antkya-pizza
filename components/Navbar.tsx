'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';
import type { Language } from '@/lib/i18n';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const links = [
    { label: t('nav.home', language), href: '#hero' },
    { label: t('nav.menu', language), href: '#menu' },
    { label: t('nav.about', language), href: '#about' },
    { label: t('nav.offers', language), href: '#offers' },
    { label: t('nav.gallery', language), href: '#gallery' },
    { label: t('nav.contact', language), href: '#location' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div
        className={`glass flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
          scrolled ? 'shadow-lg' : ''
        } bg-white/80 dark:bg-ember-900/80 backdrop-blur-md text-char dark:text-cream`}
      >
        <a href="#hero" className="font-display text-lg tracking-[0.15em] text-antakya-600 dark:text-antakya-300">
          ANTAKYA
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-current/80 transition-colors hover:text-antakya-500 dark:hover:text-antakya-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {/* Language selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1 rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Select language"
            >
              <Globe size={18} />
              <span className="text-xs font-semibold uppercase">{language}</span>
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute top-full right-0 mt-2 bg-white dark:bg-ember-800 rounded-lg shadow-lg py-2 min-w-[120px]"
                >
                  {LANGUAGES.map(({ code, label }) => (
                    <button
                      key={code}
                      onClick={() => {
                        setLanguage(code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        language === code
                          ? 'bg-antakya-100 dark:bg-antakya-900 text-antakya-700 dark:text-antakya-300 font-semibold'
                          : 'hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <ThemeToggle />
          <MagneticButton href="#menu" className="!px-6 !py-2.5 text-xs">
            {t('button.order', language)}
          </MagneticButton>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="فتح القائمة"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass absolute inset-x-4 top-20 flex flex-col gap-4 rounded-3xl p-6 lg:hidden bg-white/80 dark:bg-ember-900/80 backdrop-blur-md text-char dark:text-cream"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-body text-base"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center justify-between gap-4 pt-2">
              {/* Mobile language selector */}
              <div className="relative">
                <button
                  onClick={() => setLangOpen((o) => !o)}
                  className="flex items-center gap-1 rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                  <Globe size={16} />
                  <span className="text-xs font-semibold">{language}</span>
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute top-full left-0 mt-2 bg-white dark:bg-ember-800 rounded-lg shadow-lg py-2 min-w-[120px]"
                    >
                      {LANGUAGES.map(({ code, label }) => (
                        <button
                          key={code}
                          onClick={() => {
                            setLanguage(code);
                            setLangOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                            language === code
                              ? 'bg-antakya-100 dark:bg-antakya-900 text-antakya-700 dark:text-antakya-300 font-semibold'
                              : 'hover:bg-black/5 dark:hover:bg-white/5'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <ThemeToggle />
              <MagneticButton href="#menu" className="!px-6 !py-2.5 text-xs">
                {t('button.order', language)}
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
