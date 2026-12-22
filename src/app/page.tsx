

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#09090d] text-white" dir="rtl">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <h1 className="text-xl font-bold text-green-400">
          MC Mentor
        </h1>
        <Link
          href="/login"
          className="rounded-lg bg-green-500 px-5 py-2 font-semibold text-black"
        >
          تسجيل الدخول
        </Link>
      </nav>

      <section className="mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center">
        <span className="mb-5 rounded-full border border-green-500/30 px-4 py-2 text-sm text-green-400">
          Minecraft Server Academy
        </span>

        <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">
          تعلّم إدارة سيرفرات
          <span className="block text-green-400">
            Minecraft باحتراف
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-gray-400">
          تعلّم أساسيات السيرفرات، الإضافات، الحماية
          والإدارة من خلال دروس واختبارات عملية.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/signup"
            className="rounded-xl bg-green-500 px-7 py-3 font-bold text-black"
          >
            ابدأ التعلم
          </Link>

          <Link
            href="/login"
            className="rounded-xl border border-white/20 px-7 py-3"
          >
            لدي حساب
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-6 pb-20 md:grid-cols-3">
        {[
          ["الدروس", "تعلم أساسيات إدارة السيرفرات."],
          ["الاختبارات", "اختبر معلوماتك بعد كل درس."],
          ["التقدم", "تابع تقدمك ومستوى خبرتك."]
        ].map(([title, description]) => (
          <article
            key={title}
            className="rounded-2xl border border-white/10 bg-[#14141c] p-6"
          >
            <h3 className="mb-3 text-xl font-bold text-green-400">
              {title}
            </h3>
            <p className="text-gray-400">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
