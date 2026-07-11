/**
 * ANTAKYA - مرجع سريع لاستخدام نظام الصور والترجمات
 * 
 * Quick Reference Guide
 * Guide de Référence Rapide
 */

// ============================================
// 1️⃣ استخدام نظام الترجمات
// ============================================

import { useLanguage } from '@/lib/useLanguage';
import { t } from '@/lib/i18n';

export function ExampleComponent() {
  const { language, setLanguage } = useLanguage();

  return (
    <div>
      {/* الحصول على ترجمة */}
      <h1>{t('hero.title', language)}</h1>
      
      {/* تغيير اللغة */}
      <button onClick={() => setLanguage('en')}>English</button>
      <button onClick={() => setLanguage('ar')}>العربية</button>
      <button onClick={() => setLanguage('fr')}>Français</button>
    </div>
  );
}

// ============================================
// 2️⃣ استخدام نظام الصور
// ============================================

import Image from 'next/image';
import { IMAGES } from '@/lib/images';

export function GalleryExample() {
  return (
    <div>
      {/* صورة Hero */}
      <Image
        src={IMAGES.hero}
        alt="hero"
        fill
        className="object-cover"
        priority
      />

      {/* صورة المطعم */}
      <Image
        src={IMAGES.restaurant}
        alt="restaurant"
        width={800}
        height={600}
      />

      {/* صور المعرض */}
      <Image src={IMAGES.gallery.img1} alt="gallery 1" width={400} height={300} />
    </div>
  );
}

// ============================================
// 3️⃣ دعم RTL (العربية) و LTR (الإنجليزية)
// ============================================

export function DirectionalComponent() {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'}>
      {/* سيتحول اتجاه النص تلقائياً */}
      <p>{t('hero.description', language)}</p>
    </div>
  );
}

// ============================================
// 4️⃣ إضافة ترجمات جديدة
// ============================================

/*
في ملف lib/i18n.ts، أضف المفتاح الجديد:

export const translations: Record<Language, Record<string, string>> = {
  ar: {
    'mynewkey.label': 'النص العربي هنا',
  },
  en: {
    'mynewkey.label': 'English text here',
  },
  fr: {
    'mynewkey.label': 'Texte français ici',
  },
};

ثم استخدمه:
<h2>{t('mynewkey.label', language)}</h2>
*/

// ============================================
// 5️⃣ إضافة صور جديدة
// ============================================

/*
في ملف lib/images.ts، أضف الصورة الجديدة:

export const IMAGES = {
  // الموجودة
  hero: '/images/pizza-hero.jpg',
  
  // الجديدة
  newImage: '/images/my-new-image.jpg',
};

ثم ضع الملف في:
/public/images/my-new-image.jpg

ثم استخدمه:
<Image src={IMAGES.newImage} alt="description" fill />
*/

// ============================================
// 6️⃣ التحكم بـ Light Mode / Dark Mode
// ============================================

import { ThemeToggle } from '@/components/ThemeToggle';

export function ThemeExample() {
  return (
    <div className="bg-white dark:bg-ember-950 text-char dark:text-cream">
      {/* الخلفية: أبيض في الوضع الفاتح، أسود في المظلم */}
      {/* النص: بني غامق في الفاتح، كريم في المظلم */}
      
      <ThemeToggle /> {/* زر لتبديل الوضع */}
    </div>
  );
}

// ============================================
// 7️⃣ الألوان المتاحة
// ============================================

/*
Light Mode (الوضع الفاتح):
- bg-white                  (أبيض)
- bg-amber-50              (أمبر فاتح)
- bg-orange-50             (برتقالي فاتح)
- text-char                (بني غامق #12100D)
- text-char/70             (بني فاتح أكثر)

Dark Mode (الوضع المظلم):
- bg-ember-950             (أسود دافئ)
- bg-ember-900             (أسود مع أخضر)
- text-cream               (كريم #F6F2E9)
- text-cream/70            (كريم فاتح أكثر)

Accents (التأكيدات):
- text-antakya-500         (أخضر Antakya)
- text-antakya-300         (أخضر فاتح)
- text-crust-400           (ذهبي/Crust)
*/

// ============================================
// 8️⃣ مثال كامل مع كل شيء
// ============================================

export function CompleteExample() {
  const { language, setLanguage } = useLanguage();
  const isArabic = language === 'ar';

  return (
    <section
      dir={isArabic ? 'rtl' : 'ltr'}
      className="bg-gradient-to-br from-white via-amber-50 to-orange-50 dark:from-ember-950 dark:via-ember-900 dark:to-ember-800 text-char dark:text-cream"
    >
      {/* العنوان الرئيسي */}
      <h1 className="text-5xl font-display text-antakya-500 dark:text-antakya-300">
        {t('hero.title', language)}
      </h1>

      {/* الوصف */}
      <p className="text-char/70 dark:text-cream/70">
        {t('hero.description', language)}
      </p>

      {/* الصورة */}
      <div className="relative h-[400px] w-full">
        <Image
          src={IMAGES.hero}
          alt="hero"
          fill
          className="object-cover rounded-2xl"
          priority
        />
      </div>

      {/* الأزرار */}
      <div className="flex gap-4">
        <button
          onClick={() => setLanguage('ar')}
          className="px-4 py-2 rounded-lg bg-antakya-500 text-white dark:bg-antakya-600"
        >
          العربية
        </button>
        <button
          onClick={() => setLanguage('en')}
          className="px-4 py-2 rounded-lg bg-antakya-500 text-white dark:bg-antakya-600"
        >
          English
        </button>
        <button
          onClick={() => setLanguage('fr')}
          className="px-4 py-2 rounded-lg bg-antakya-500 text-white dark:bg-antakya-600"
        >
          Français
        </button>
      </div>
    </section>
  );
}
