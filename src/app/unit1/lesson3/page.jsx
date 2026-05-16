import Link from 'next/link';

export default function Lesson3() {
  const digestionTypes = [
    {
      title: "الهضم الميكانيكي",
      description: "تكسير الطعام إلى أجزاء صغيرة بالمضغ وحركة المعدة",
      icon: "🦷",
      examples: ["مضغ الطعام بالأسنان", "انقباض عضلات المعدة"]
    },
    {
      title: "الهضم الكيميائي",
      description: "تحويل الطعام إلى مواد بسيطة بواسطة الإنزيمات",
      icon: "🧪",
      examples: ["اللعاب في الفم", "العصارة المعدية", "إنزيمات البنكرياس"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-indigo-900 mb-4">الدرس الثالث: عملية الهضم</h1>
          <div className="bg-indigo-100 text-indigo-700 py-2 px-6 rounded-full inline-block font-bold">
            مفهوم الهضم: تحويل الطعام من مواد معقدة إلى مواد بسيطة يسهل امتصاصها
          </div>
        </header>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {digestionTypes.map((type, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 shadow-sm border-b-4 border-indigo-500">
              <div className="text-4xl mb-4">{type.icon}</div>
              <h2 className="text-2xl font-bold text-slate-800 mb-3">{type.title}</h2>
              <p className="text-slate-600 mb-4 h-12">{type.description}</p>
              <ul className="space-y-2">
                {type.examples.map((ex, i) => (
                  <li key={i} className="bg-slate-50 p-2 rounded-lg text-sm text-slate-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                    {ex}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mb-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 border-r-4 border-indigo-500 pr-4">رحلة الهضم الكيميائي</h2>
          <div className="space-y-8 relative before:absolute before:right-4.25 before:top-0 before:bottom-0 before:w-0.5 before:bg-indigo-100">
            <div className="relative pr-12">
              <div className="absolute right-0 top-1 w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <h3 className="font-bold text-lg text-indigo-900">في الفم</h3>
              <p className="text-slate-600">يبدأ هضم النشويات بفضل اللعاب الذي يحتوي على إنزيمات محللة.</p>
            </div>
            <div className="relative pr-12">
              <div className="absolute right-0 top-1 w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
              <h3 className="font-bold text-lg text-indigo-900">في المعدة</h3>
              <p className="text-slate-600">تفرز العصارة المعدية لهضم البروتينات وقتل الجراثيم.</p>
            </div>
            <div className="relative pr-12">
              <div className="absolute right-0 top-1 w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
              <h3 className="font-bold text-lg text-indigo-900">في الأمعاء الدقيقة</h3>
              <p className="text-slate-600">تكتمل العملية بمساعدة عصارات الكبد والبنكرياس.</p>
            </div>
          </div>
        </section>

        {/* Fact Box */}
        <div className="bg-indigo-900 text-white p-6 rounded-2xl flex items-center gap-6">
          <div className="text-4xl">💡</div>
          <div>
            <h4 className="font-bold text-xl mb-1">ما هي الإنزيمات؟</h4>
            <p className="text-indigo-100 opacity-90">هي مواد تساعد على تسريع عملية تحليل الطعام إلى مواد بسيطة يسهل امتصاصها.</p>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between items-center mt-16">
          <Link href="/unit1/lesson2" className="text-slate-500 font-bold hover:text-indigo-600 transition">
            ← العودة للدرس السابق
          </Link>
          <Link href="/unit1/lesson4" className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-xl shadow-indigo-200">
            الدرس الرابع: امتصاص الغذاء
          </Link>
        </div>
      </div>
    </div>
  );
}