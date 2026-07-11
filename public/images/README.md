# تعليمات تغيير الصور والمحتوى

## تغيير الصور بسهولة

### 1. **صورة Hero (الصورة الرئيسية)**
- المسار: `/public/images/pizza-hero.jpg`
- الحجم المقترح: 1200x800 px
- الصيغة: JPG أو PNG

**الخطوات:**
1. استبدل الملف `pizza-hero.jpg` بصورتك الجديدة
2. تأكد أن اسم الملف هو نفسه أو حدّث المسار في `lib/images.ts`

---

### 2. **اللوجو**
- المسار: `/public/images/logo.png`
- الحجم المقترح: 200x200 px
- الصيغة: PNG مع خلفية شفافة

---

### 3. **صورة المطعم**
- المسار: `/public/images/restaurant.jpg`
- الحجم المقترح: 1600x1000 px

---

### 4. **قائمة الطعام**
- المسار: `/public/images/menu.jpg`
- الحجم المقترح: 1200x1600 px

---

### 5. **صور المعرض (Gallery)**
- المسارات:
  - `/public/images/gallery-1.jpg`
  - `/public/images/gallery-2.jpg`
  - `/public/images/gallery-3.jpg`
  - `/public/images/gallery-4.jpg`
- الحجم المقترح: 800x600 px لكل صورة

---

## تعديل الصور برمجيًا

إذا أردت إضافة صورة جديدة أو تغيير المسارات:

### في ملف `lib/images.ts`:

```typescript
export const IMAGES = {
  hero: '/images/pizza-hero.jpg',      // اسم الملف هنا
  logo: '/images/logo.png',
  // أضف صور جديدة هنا
};
```

ثم استخدمها في المكونات:

```typescript
import { IMAGES } from '@/lib/images';
import Image from 'next/image';

<Image src={IMAGES.hero} alt="hero" fill className="object-cover" />
```

---

## تغيير النصوص والترجمات

### في ملف `lib/i18n.ts`:

```typescript
export const translations = {
  ar: {
    'hero.eyebrow': 'نار حقيقية · طعم أنطاكيا',  // غيّر النص هنا
    'hero.title': 'بيتزا تُخبز بشغف عائلي.',
  },
  en: {
    'hero.eyebrow': 'Real Fire · Antakya Taste',
  },
  fr: {
    'hero.eyebrow': 'Vrai Feu · Goût d\'Antioche',
  },
};
```

---

## اختبار التغييرات

```bash
cd antakya
npm run dev
```

ثم اذهب إلى: http://localhost:3000

---

## نصائح مهمة

✅ استخدم صور بجودة عالية (min 300 dpi للطباعة)
✅ اختبر في كل من الوضع الفاتح والمظلم
✅ استخدم صور محسّنة للويب (استخدم أدوات مثل ImageOptim أو Squoosh)
✅ الامتديادات المدعومة: JPG, PNG, WebP

---

## هيكل المشروع

```
antakya/
├── public/
│   └── images/          ← ضع الصور هنا
│       ├── pizza-hero.jpg
│       ├── logo.png
│       ├── restaurant.jpg
│       ├── menu.jpg
│       └── gallery-*.jpg
├── lib/
│   ├── i18n.ts         ← النصوص والترجمات
│   ├── images.ts       ← مسارات الصور
│   └── useLanguage.tsx ← إدارة اللغات
└── components/
    └── Hero.tsx        ← مكون Hero الرئيسي
```

---

يمكنك تغيير أي شيء بسهولة دون الحاجة إلى معرفة عميقة بالبرمجة! 🚀
