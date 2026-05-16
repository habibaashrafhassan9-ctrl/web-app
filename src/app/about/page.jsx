import Link from 'next/link';

export default function About() {
  const values = [
    {
      title: "تبسيط العلوم",
      description: "نحول المصطلحات العلمية المعقدة إلى قصص وتجارب بصرية سهلة الفهم.",
      icon: "🧬"
    },
    {
      title: "التعلم التفاعلي",
      description: "نؤمن أن الطالب يتعلم بشكل أفضل عندما يشارك ويتفاعل مع المحتوى.",
      icon: "🎮"
    },
    {
      title: "الوصول الشامل",
      description: "منصتنا متاحة للجميع في أي وقت ومن أي جهاز لتسهيل رحلة المعرفة.",
      icon: "🌍"
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Hero Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-100 px-6">
        <div className="max-w-4xl mx-auto text-right">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
            نحن نجعل دراسة <span className="text-blue-600">جسم الإنسان</span> مغامرة لا تُنسى
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            منصة تعليمية متطورة تهدف إلى تمكين الطلاب من فهم خبايا الجهاز الهضمي والعمليات الحيوية بأسلوب رقمي حديث يواكب تطلعات الجيل الجديد.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 text-right">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">رؤيتنا التعليمية</h2>
              <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                بدأ هذا المشروع بفكرة بسيطة: لماذا تكون العلوم صعبة بينما يمكن أن تكون ممتعة؟ ركزنا في "هضمي تِك" على تحويل المنهج الدراسي للجهاز الهضمي إلى رحلة بصرية تبدأ من أول قضمة طعام وحتى إنتاج الطاقة.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
                  <span className="text-slate-700 font-medium text-lg">محتوى مبني على مناهج علمية رصينة.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
                  <span className="text-slate-700 font-medium text-lg">بيئة تعليمية خالية من الإعلانات المزعجة.</span>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-square bg-blue-600 rounded-3xl rotate-3 flex items-center justify-center text-9xl shadow-2xl">
                💡
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-900 text-white px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16 underline decoration-blue-500 decoration-4 underline-offset-8">قيمنا الأساسية</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((val, i) => (
              <div key={i} className="text-right p-8 rounded-2xl border border-slate-800 bg-slate-800/50 hover:border-blue-500 transition-colors">
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-blue-400">{val.title}</h3>
                <p className="text-slate-400 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 text-center px-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">هل أنت مستعد لبدء الرحلة؟</h2>
        <Link 
          href="/units" 
          className="inline-block bg-blue-600 text-white px-12 py-4 rounded-2xl font-black text-xl hover:bg-blue-700 transition shadow-xl shadow-blue-200"
        >
          اذهب إلى الوحدات الدراسية
        </Link>
      </section>
    </div>
  );
}