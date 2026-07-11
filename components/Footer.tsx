'use client';

import { Instagram, Facebook } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

function TiktokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function Footer() {
  const { language } = useLanguage();

  const links = [
    { label: t('nav.home', language), href: '#hero' },
    { label: t('nav.menu', language), href: '#menu' },
    { label: t('nav.about', language), href: '#about' },
    { label: t('nav.contact', language), href: '#location' },
  ];

  return (
    <footer className="relative border-t border-current/10 bg-ember-950 py-16 text-cream" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          <Reveal>
            <span className="font-display text-2xl tracking-[0.15em]">ANTAKYA</span>
            <p className="mt-3 max-w-xs font-body text-sm text-cream/50">
              {t('footer.tagline', language)}
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: Instagram, href: 'https://www.instagram.com/pizzeria_antakya?igsh=MXcxb3duNm1zM3hsZw==' },
                { Icon: Facebook, href: 'https://www.facebook.com/share/1Be2WZqNFx/' },
                { Icon: TiktokIcon, href: 'https://www.tiktok.com/@antakyapizzeria?_r=1&_t=ZS-97t6AiYAGb2' }
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 transition-colors hover:border-antakya-500 hover:text-antakya-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-body text-sm font-semibold text-cream/80">{t('footer.quick_links', language)}</p>
            <ul className="mt-4 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-body text-sm text-cream/50 hover:text-antakya-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-6 text-center font-body text-xs text-cream/40">
          © {new Date().getFullYear()} ANTAKYA Pizza & Fast Food. {t('footer.rights', language)}
        </div>
      </div>
    </footer>
  );
}
