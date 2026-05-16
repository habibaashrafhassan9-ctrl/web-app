import Link from 'next/link';

export default function Lesson1() {
  const objectives = [
    "تعريف مفهوم الجهاز الهضمي",
    "توضيح أهمية الجهاز الهضمي للجسم",
    "فهم مسار الطعام الأساسي"
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8 dir-rtl text-right" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10">
          <span className="text-blue-600 font-bold tracking-wide uppercase text-sm">الوحدة الأولى</span>
          <h1 className="text-4xl font-extrabold text-slate-900 mt-2">مقدمة عن الجهاز الهضمي</h1>
        </header>

        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">ما هو الجهاز الهضمي؟</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            الجهاز الهضمي هو مجموعة من الأعضاء التي تعمل معًا لتحويل الطعام إلى مواد بسيطة يستفيد منها الجسم في النمو والطاقة.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-blue-50 border-r-4 border-blue-500 p-4 rounded-lg">
            <h3 className="font-bold text-blue-800">أهمية الجهاز الهضمي:</h3>
            <ul className="mt-2 space-y-1 text-blue-900">
              <li>• تزويد الجسم بالطاقة</li>
              <li>• بناء الأنسجة والنمو</li>
              <li>• الحفاظ على صحة الجسم</li>
            </ul>
          </div>
          
          <div className="bg-green-50 border-r-4 border-green-500 p-4 rounded-lg">
            <h3 className="font-bold text-green-800">مسار الطعام:</h3>
            <p className="mt-2 text-green-900">
              الفم ← المريء ← المعدة ← الأمعاء الدقيقة ← الأمعاء الغليظة
            </p>
          </div>
        </section>

        <div className="flex justify-between items-center mt-12">
          <Link href="/units" className="text-slate-500 hover:text-slate-800 transition">
             العودة للوحدات
          </Link>
          <Link href="/unit1/lesson2" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg transition">
            الدرس التالي: أعضاء الجهاز الهضمي
          </Link>
        </div>
      </div>
    </div>
  );
}