# بورتفوليو جينيس

موقع بورتفوليو تفاعلي لجينيس — مصمم جرافيك و3D في القاهرة. عربي بالكامل، اتجاه RTL، وضع داكن، بشغل حقيقي في الهوية البصرية والتصور ثلاثي الأبعاد والتشطيب الداخلي وواجهات المحلات.

## إيه المشروع

صفحة واحدة فيها أقسام: الهيرو، الخدمات، المكعب (٦ أوشاش)، المسار، المشاريع (كاروسيل)، العملاء، «عني»، والتواصل. الحركة مبنية على `gsap` + `ScrollTrigger` و`Lenis` للتمرير الناعم و`SplitType` لتقسيم النصوص.

- الكود: `src/App.tsx` (المكوّن الأساسي) و`src/style.css` (كل التنسيقات).
- الأصول: `src/assets/` (صور المشاريع، الشعار، الفافيكون، صور الكاركتر).
- الخطوط: `src/fonts/` محلية بالكامل (Alexandria، IBM Plex Sans Arabic، Amiri، JetBrains Mono) — مفيش أي طلب لخطوط خارجية.
- مكتبات الحركة: `src/vendor/motion.js` (نسخة مجمّعة من gsap وLenis وSplitType).

## التشغيل محلياً

```bash
npm install
npm run dev
```

يفتح على `http://localhost:5173/genius-portfolio/`.

## البناء

```bash
npm run build
```

الناتج بيتكتب في مجلد `docs/` (مش `dist/`) عن قصد، لأن GitHub Pages بينشر منه مباشرة. المجلد ده متحوّز في الريبو.

للمعاينة قبل النشر:

```bash
npm run preview
```

## النشر

الموقع منشور على GitHub Pages من فرع `main` ومجلد `docs`:

- الإعدادات: Settings → Pages → Source: Deploy from a branch → `main` / `/docs`.
- الرابط: https://genius4designs-source.github.io/genius-portfolio/

أي تعديل: عدّل في `src/`، شغّل `npm run build`، وبعدين اعمل commit وpush للمجلد `docs/` مع الكود.

نسخة تانية شغالة على نفس المحتوى: https://files.instinct.com/13eug9e8h0s1

## بنية المشروع

```
index.html          نقطة الدخول
vite.config.ts      إعدادات Vite (base: /genius-portfolio/)
src/main.tsx        تشغيل React
src/App.tsx         كل أقسام الصفحة والحركة
src/style.css       التنسيقات
src/assets/         الصور والشعار
src/fonts/          الخطوط (woff2)
src/vendor/         gsap + Lenis + SplitType
docs/               ناتج البناء المنشور على Pages
```

## ملاحظات

- الصور الحقيقية للعملاء (قهوة زمان، الخطيب ستور، كيڤانا، هامر…) مضافة بموافقة صاحب العمل؛ الصورة الشخصية الحالية مؤقتة وبتتغيّر ببورتريه أبيض وأسود جديد.
- الأرقام والروابط الاجتماعية في قسم التواصل بتتحدّث من `src/App.tsx`.
