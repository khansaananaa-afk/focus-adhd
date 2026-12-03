# FOCUS – ADHD Awareness & Screening

فحص استكشافي (ليس تشخيصاً طبياً). React + TypeScript + Tailwind. لا يخزّن ولا يرسل أي بيانات.

## تشغيل محلي
    npm install
    npm run dev

## النشر على GitHub Pages
1. ارفع كل الملفات إلى مستودع فرعه الرئيسي `main`.
2. من Settings ← Pages ← Source اختر **GitHub Actions**.
3. بعد انتهاء الـ Action يظهر الرابط في نفس الصفحة.

## التطوير مستقبلاً
- الأسئلة: `src/data/questions.ts`
- منطق التحليل: `src/lib/analysis.ts` (مستقل عن الواجهة، وفيه واجهة `Scorer` لدمج أدوات معتمدة مثل ASRS لاحقاً)
