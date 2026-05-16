import Link from 'next/link';

export default function Lesson2() {
  const digestiveTrack = [
    { name: "الفم", role: "مضغ الطعام وخلطه باللعاب" },
    { name: "البلعوم", role: "ممر للطعام" },
    { name: "المريء", role: "نقل الطعام للمعدة" },
    { name: "المعدة", role: "خلط وهضم الطعام" },
    { name: "الأمعاء الدقيقة", role: "إكمال الهضم وامتصاص الغذاء" },
    { name: "الأمعاء الغليظة", role: "امتصاص الماء وتكوين الفضلات" },
  ];

  const accessoryOrgans = [
    { name: "الكبد", role: "يفرز العصارة الصفراوية" },
    { name: "البنكرياس", role: "يفرز إنزيمات هاضمة" },
    { name: "الغدد اللعابية", role: "تفرز اللعاب الذي يبدأ الهضم" },
  ];

  return (
    <div className="min-h-screen bg-white p-8" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12 border-b border-slate-100 pb-6">
          <h1 className="text-3xl font-black text-blue-700">الدرس الثاني: أعضاء الجهاز الهضمي</h1>
          <p className="text-slate-500 mt-2 text-lg">سنتعرف في هذا الدرس على مكونات الجهاز الهضمي ووظيفة كل عضو.</p>
        </header>

        {/* Section 1: Digestive Track */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
            أولاً: القناة الهضمية
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {digestiveTrack.map((item, index) => (
              <div key={index} className="p-5 rounded-2xl bg-blue-50 border border-blue-100 hover:shadow-md transition">
                <h3 className="font-bold text-blue-900 text-lg mb-2">{item.name}</h3>
                <p className="text-blue-700 text-sm leading-relaxed">{item.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Accessory Organs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
            ثانياً: الأعضاء الملحقة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {accessoryOrgans.map((item, index) => (
              <div key={index} className="p-5 rounded-2xl bg-amber-50 border border-amber-100 hover:shadow-md transition">
                <h3 className="font-bold text-amber-900 text-lg mb-2">{item.name}</h3>
                <p className="text-amber-700 text-sm leading-relaxed">{item.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="mb-12 bg-slate-900 rounded-3xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">كيف نفرق بينهما؟</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="py-4 px-2 text-indigo-400">النوع</th>
                  <th className="py-4 px-2 text-indigo-400">الفرق الجوهري</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-800">
                  <td className="py-4 px-2 font-bold">القناة الهضمية</td>
                  <td className="py-4 px-2 text-slate-300">يمر فيها الطعام مباشرة</td>
                </tr>
                <tr>
                  <td className="py-4 px-2 font-bold">الأعضاء الملحقة</td>
                  <td className="py-4 px-2 text-slate-300">تساعد في الهضم دون مرور الطعام بها</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-16 pt-8 border-t border-slate-100">
          <Link href="/unit1/lesson1" className="text-blue-600 font-bold hover:underline">
            ← الدرس السابق
          </Link>
          <Link href="/unit1/lesson3" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            الدرس الثالث: عملية الهضم
          </Link>
        </div>
      </div>
    </div>
  );
}