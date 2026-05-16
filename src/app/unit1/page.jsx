import Link from 'next/link';

export default function Lesson4() {
  const absorptionFacts = [
    {
      title: "تعريف الامتصاص",
      detail: "هو عملية انتقال المواد الغذائية المهضومة من الجهاز الهضمي إلى الدم ليتم توزيعها على خلايا الجسم.",
      icon: "💉"
    },
    {
      title: "مقر الامتصاص",
      detail: "تحدث معظم عملية امتصاص الغذاء في الأمعاء الدقيقة.",
      icon: "📍"
    }
  ];

  return (
    <div className="min-h-screen bg-emerald-50 p-8 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold text-emerald-900 mb-2">الدرس الرابع: امتصاص الغذاء</h1>
          <p className="text-emerald-700 font-medium">كيف يستفيد جسمك من الطعام بعد هضمه؟</p>
        </header>

        {/* Absorption Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {absorptionFacts.map((fact, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-emerald-500">
              <div className="text-3xl mb-3">{fact.icon}</div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">{fact.title}</h2>
              <p className="text-slate-600 leading-relaxed">{fact.detail}</p>
            </div>
          ))}
        </div>

        {/* The Villi Section (الزغابات) */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mb-10 border border-emerald-100">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-right">
              <h2 className="text-2xl font-bold text-emerald-800 mb-4">سر الامتصاص: الزغابات</h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                تحتوي جدران الأمعاء الدقيقة على بروزات دقيقة تسمى <span className="font-bold text-emerald-600 underline">الزغابات</span>.
              </p>
              <div className="space-y-4">
                <div className="bg-emerald-50 p-4 rounded-xl">
                  <h4 className="font-bold text-emerald-900">أهمية الزغابات:</h4>
                  <p className="text-emerald-800 text-sm italic">"زيادة مساحة سطح الأمعاء لتسريع عملية امتصاص الغذاء."</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-64 h-48 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 font-bold border-2 border-dashed border-emerald-300">
              [صورة توضيحية للزغابات]
            </div>
          </div>
        </section>

        {/* Blood Role */}
        <div className="bg-red-50 border-2 border-red-100 p-6 rounded-2xl mb-12">
          <h3 className="text-xl font-bold text-red-800 mb-3 flex items-center gap-2">
            <span>❤️</span> دور الدم بعد الامتصاص
          </h3>
          <p className="text-red-900">
            بمجرد انتقال الغذاء من الأمعاء إلى الدم، يقوم الدم بنقله إلى جميع خلايا الجسم لتزويدها بالطاقة اللازمة للنمو والحركة.
          </p>
        </div>

        {/* Navigation - تم التعديل هنا */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-emerald-200">
          <Link href="/unit1/lesson3" className="text-emerald-700 font-bold hover:underline">
            ← الدرس السابق: عملية الهضم
          </Link>
          
          {/* الزر الجديد للاختبار النهائي */}
          <Link href="/unit1/exame" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 flex items-center gap-2">
            <span>الانتقال لاختبار الوحدة</span>
            <span className="text-xl">📝</span>
          </Link>
        </div>
      </div>
    </div>
  );
}