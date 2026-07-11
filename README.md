# ANTAKYA — Pizza & Fast Food Landing Page

مشروع Next.js 15 (App Router) + TypeScript + Tailwind CSS كامل وجاهز للتشغيل.

## التشغيل محليًا

```bash
npm install
npm run dev
```

افتح http://localhost:3000

## البناء للإنتاج

```bash
npm run build
npm start
```

## التقنيات المستخدمة

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** — بنظام ألوان مخصص لهوية أنطاكيا (أخضر الشعار + ذهبي القشرة)
- **Framer Motion** — كشف عند التمرير، انتقالات، أزرار مغناطيسية
- **GSAP** — تأثير الدخان والـ parallax في قسم البطل (Hero)
- **Lenis** — تمرير سلس (Smooth Scroll)
- **React Three Fiber / Three.js / drei** — مشهد بيتزا وصبار ثلاثي الأبعاد إجرائي (procedural)، بدون ملفات نماذج خارجية
- **Lucide Icons**

## هوية التصميم (Design Tokens)

| العنصر | القيمة |
|---|---|
| الوضع الليلي (خلفية) | `#0A0F0C` |
| الأخضر الأساسي (من الشعار) | `#4C7A57` |
| الأخضر الغامق | `#2C4B36` |
| الذهبي/القشرة | `#C6923F` |
| الكريمي (نص فاتح) | `#F6F2E9` |
| خط العرض (Display) | Fraunces |
| خط النص (Body) | Manrope |

## هيكلة المشروع

```
app/
  layout.tsx        — الخطوط، RTL، الثيم، SEO
  page.tsx           — تجميع كل الأقسام
  globals.css         — متغيرات الثيم + طبقة الـ glass/noise
components/
  Navbar, Hero, PizzaScene, WhyChooseUs, Menu,
  FeaturedPizza, Offers, Gallery, Testimonials,
  About, Location, Footer, ThemeProvider, ThemeToggle,
  SmoothScroll, Loader, MagneticButton, Reveal
data/
  menu.ts            — بيانات المنيو (سهل التعديل/الربط بـ API لاحقًا)
```

## ملاحظات مهمة قبل النشر

1. **الصور**: الصور الحالية من Unsplash كـ placeholder. استبدلها بصور المطعم/الأطباق الحقيقية في `data/menu.ts` والمكونات الأخرى (About, FeaturedPizza, Gallery).
2. **الشعار الحقيقي**: مشهد الـ 3D (`components/PizzaScene.tsx`) مبني بأشكال هندسية إجرائية (procedural) حتى يعمل المشروع فورًا بدون ملفات خارجية. إذا توفر عندك ملف شعار/نموذج ثلاثي الأبعاد حقيقي (`.glb`/`.png`)، أرسله لي وأقدر أدمجه في المشهد أو أستخرج الألوان الدقيقة منه.
3. **بيانات التواصل**: رقم الهاتف/واتساب والعنوان في `components/Location.tsx` هي بيانات تجريبية — بدّلها ببيانات المطعم الحقيقية.
4. **خرائط جوجل**: الخريطة المدمجة تستخدم رابط embed عام؛ للحصول على دبوس دقيق لموقعك، ولّد رابط "Embed a map" من Google Maps الخاص بموقعك واستبدل الـ `src` في `Location.tsx`.
5. تم اختبار `npm install` و`npm run build` بنجاح ✅.
