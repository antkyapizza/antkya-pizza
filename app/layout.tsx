import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LanguageProvider } from '@/lib/useLanguage';
import { SmoothScroll } from '@/components/SmoothScroll';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'ANTAKYA | بيتزا وفاست فود بطعم أصيل | Antioche Pizza | Antioche Pizzeria',
  description:
    'ANTAKYA — بيتزا مخبوزة على الحجر، برغر، فرايز ومشروبات. عجين طازج يوميًا، مكونات فاخرة، وتوصيل سريع.',
  keywords: ['بيتزا', 'أنطاكيا', 'فاست فود', 'برغر', 'توصيل طعام', 'pizza', 'antioche'],
  openGraph: {
    title: 'ANTAKYA Pizza & Fast Food',
    description: 'نار حقيقية، طعم أنطاكيا | Real Fire, Antioch Taste',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased bg-white dark:bg-ember-950 text-char dark:text-cream transition-colors">
        <ThemeProvider>
          <LanguageProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
