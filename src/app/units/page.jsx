import Link from 'next/link';

export default function Units() {
  // هنا نضع الوحدة الوحيدة المتاحة حالياً بناءً على ملفك
  const currentUnit = {
    id: 1,
    title: "الوحدة الأولى: الجهاز الهضمي",
    lessonsCount: 5,
    description: "استكشف رحلة الطعام العجيبة داخل جسم الإنسان، وتعرف على كيفية تحويل الوجبات إلى طاقة حيوية ونمو.",
    icon: "🍔",
    path: "/unit1",
    features: ["شرح مبسط", "رسوم توضيحية", "اختبار نهائي"]
  };

  return (
    <div className="min-h-screen bg-white py-12 px-6" dir="rtl">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <header className="text-right mb-16 border-r-8 border-blue-600 pr-6">
          <h1 className="text-4xl font-black text-slate-900 mb-2">المنهج الدراسي</h1>
          <p className="text-lg text-slate-500">مرحباً بك! ابدأ دراسة الوحدات المتاحة حالياً.</p>
        </header>

        {/* Main Unit Card - جعلناها كبيرة ومميزة لأنها الوحيدة */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center gap-12">
            
            {/* Icon/Illustration Side */}
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="w-48 h-48 bg-blue-50 rounded-full flex items-center justify-center text-7xl shadow-inner animate-pulse">
                {currentUnit.icon}
              </div>
            </div>

            {/* Content Side */}
            <div className="flex-1 text-right">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                الوحدة المفعّلة
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-4 mb-6">
                {currentUnit.title}
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                {currentUnit.description}
              </p>

              {/* Features Tags */}
              <div className="flex flex-wrap gap-3 mb-10">
                {currentUnit.features.map((feature, i) => (
                  <span key={i} className="flex items-center gap-1 text-sm font-medium text-slate-500 bg-slate-50 px-4 py-2 rounded-xl">
                    <span className="text-green-500">✓</span> {feature}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href={currentUnit.path} 
                  className="bg-blue-600 text-white text-center px-10 py-4 rounded-2xl font-bold text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95"
                >
                  ابدأ الدراسة الآن
                </Link>
                <div className="flex items-center justify-center px-6 py-4 text-slate-400 font-medium">
                   5 دروس تعليمية
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Motivation Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 text-right">
                <h4 className="font-bold text-slate-800 mb-2">تعلم بالسرعة التي تناسبك</h4>
                <p className="text-sm text-slate-500">الدروس متاحة 24/7، يمكنك العودة لأي معلومة في أي وقت.</p>
            </div>
            <div className="p-6 text-right border-x border-slate-100">
                <h4 className="font-bold text-slate-800 mb-2">اختبر معلوماتك</h4>
                <p className="text-sm text-slate-500">بعد كل درس هناك مراجعة سريعة لضمان تثبيت المعلومة.</p>
            </div>
            <div className="p-6 text-right">
                <h4 className="font-bold text-slate-800 mb-2">محتوى موثوق</h4>
                <p className="text-sm text-slate-500">تم إعداد المادة العلمية بعناية لتناسب المناهج الدراسية.</p>
            </div>
        </div>
      </div>
    </div>
  );
}