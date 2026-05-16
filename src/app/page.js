import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative px-6 pt-14 lg:px-8 bg-linear-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-right" dir="rtl">
          <div className="hidden sm:mb-8 sm:flex sm:justify-start">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
              اكتشف كيف يعمل جسمك اليوم. <Link href="/about" className="font-semibold text-blue-600"><span className="absolute inset-0" aria-hidden="true" />اقرأ المزيد <span aria-hidden="true">&larr;</span></Link>
            </div>
          </div>
          <div className="text-right">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl leading-tight">
              تعلم <span className="text-blue-600">الجهاز الهضمي</span> بطريقة تفاعلية حديثة
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              منصة تعليمية متخصصة تبسط العلوم الطبيعية للطلاب. ابدأ رحلتك من الفم وصولاً إلى الامتصاص والإخراج مع دروس مدعومة بالرسومات والاختبارات الذكية.
            </p>
            <div className="mt-10 flex items-center justify-start gap-x-6">
              <Link
                href="/units"
                className="rounded-2xl bg-blue-600 px-10 py-4 text-lg font-bold text-white shadow-xl hover:bg-blue-500 transition-all active:scale-95"
              >
                ابدأ رحلة التعلم
              </Link>
              <Link href="/unit1/lesson1" className="text-sm font-semibold leading-6 text-gray-900 border-b-2 border-transparent hover:border-blue-600 transition-all">
                تجربة درس مجاني <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="py-24 bg-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-y-16 text-center lg:grid-cols-3 dir-rtl" dir="rtl">
            <div className="mx-auto flex max-w-xs flex-col gap-y-4">
              <dt className="text-base leading-7 text-gray-600">دروس تفاعلية</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">5 دروس</dd>
            </div>
            <div className="mx-auto flex max-w-xs flex-col gap-y-4">
              <dt className="text-base leading-7 text-gray-600">اختبارات تقييمية</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">100% شمولية</dd>
            </div>
            <div className="mx-auto flex max-w-xs flex-col gap-y-4">
              <dt className="text-base leading-7 text-gray-600">شهادات إتمام</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">رقمية فورية</dd>
            </div>
          </div>
        </div>
      </section>

      {/* Monetization/Profit Insight (For Developer) */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-24">
        <div className="rounded-3xl bg-slate-900 p-8 md:p-16 text-right shadow-2xl overflow-hidden relative" dir="rtl">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-6">كيف تحقق هذه المنصة أرباحاً؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-300">
              <div className="space-y-4">
                <p className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white text-xs">1</span>
                  <span><strong>نظام العضوية المميزة:</strong> إتاحة الدروس المتقدمة والاختبارات النهائية للمشتركين فقط.</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white text-xs">2</span>
                  <span><strong>بيع الشهادات:</strong> رسوم رمزية مقابل استخراج شهادة إتمام الوحدة موثقة باسم الطالب.</span>
                </p>
              </div>
              <div className="space-y-4">
                <p className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white text-xs">3</span>
                  <span><strong>خدمات المدارس:</strong> توفير نسخ مخصصة للمعلمين لمتابعة نتائج طلابهم عبر لوحة تحكم إدارية.</span>
                </p>
              </div>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
        </div>
      </section>
    </div>
  );
}