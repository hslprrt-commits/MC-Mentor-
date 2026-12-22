# MC Mentor Web

نسخة تأسيسية لمنصة MC Mentor التعليمية باستخدام Next.js وSupabase.

## المتطلبات
- Node.js 20.9 أو أحدث
- مشروع Supabase
- حساب Vercel للنشر

## التشغيل
1. انسخ `.env.example` إلى `.env.local`.
2. ضع رابط مشروع Supabase ومفتاح publishable/anon في المتغيرات.
3. نفّذ `supabase/schema.sql` من SQL Editor في Supabase.
4. من إعدادات Supabase Auth اضبط Site URL وRedirect URLs على رابط موقعك المحلي ورابط Vercel.
5. نفّذ:
   ```bash
   npm install
   npm run dev
   ```

## صفحات النسخة الأولى
- `/` الصفحة الرئيسية
- `/signup` إنشاء حساب
- `/login` تسجيل الدخول
- `/forgot-password` استرجاع كلمة المرور
- `/reset-password` تعيين كلمة مرور جديدة
- `/dashboard` لوحة الطالب المحمية

## الأمان
- جلسات Supabase تُدار عبر cookies باستخدام `@supabase/ssr`.
- يتم التحقق من المستخدم على السيرفر باستخدام `auth.getUser()`.
- RLS مفعّل على جدول الملفات الشخصية.
- لا توجد صلاحية Admin ضمن بيانات التسجيل.
- لا تضع service-role key في متغيرات `NEXT_PUBLIC_*`.

## حدود هذه النسخة
هذه مرحلة تأسيسية وليست إصداراً نهائياً. يلزم ضبط Supabase وRedirect URLs ثم تشغيل build واختبار تدفقات التسجيل والدخول والاسترجاع. محتوى الدروس والاختبارات وتتبع XP ولوحة الإدارة الفعلية لم تُنفذ بعد.
