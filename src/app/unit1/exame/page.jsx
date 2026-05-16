"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function UnitExam() {
  // الأسئلة مأخوذة من ملف "الجهاز الهضمي" الخاص بك
  const questions = [
    {
      id: 1,
      question: "الجهاز الهضمي هو:",
      options: ["مجموعة أعضاء تهضم الطعام", "جهاز للتنفس", "جهاز للحركة"],
      correct: 0,
    },
    {
      id: 2,
      question: "يبدأ هضم الطعام في:",
      options: ["المعدة", "الفم", "الأمعاء"],
      correct: 1,
    },
    {
      id: 3,
      question: "العضو المسؤول عن امتصاص الغذاء هو:",
      options: ["الأمعاء الدقيقة", "المريء", "البلعوم"],
      correct: 0,
    },
    {
      id: 4,
      question: "ينتقل الطعام من الفم مباشرة إلى:",
      options: ["المعدة", "المريء", "الأمعاء الدقيقة"],
      correct: 1,
    },
    {
      id: 5,
      question: "من أهمية الجهاز الهضمي للجسم:",
      options: ["إنتاج الصوت", "تزويد الجسم بالطاقة", "تحريك العضلات"],
      correct: 1,
    }
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (selectedIndex) => {
    if (selectedIndex === questions[currentStep].correct) {
      setScore(score + 1);
    }

    const nextStep = currentStep + 1;
    if (nextStep < questions.length) {
      setCurrentStep(nextStep);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 text-right" dir="rtl">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Progress Bar */}
        {!isFinished && (
          <div className="w-full h-2 bg-slate-100">
            <div 
              className="h-full bg-indigo-600 transition-all duration-500" 
              style={{ width: `${((currentStep) / questions.length) * 100}%` }}
            ></div>
          </div>
        )}

        <div className="p-8 md:p-12">
          {!isFinished ? (
            <div>
              <div className="mb-8">
                <span className="text-indigo-600 font-bold text-sm uppercase tracking-wider">اختبار الوحدة الأولى</span>
                <h2 className="text-2xl md:text-3xl font-black text-slate-800 mt-2">
                  {questions[currentStep].question}
                </h2>
              </div>

              <div className="grid gap-4">
                {questions[currentStep].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className="w-full text-right p-5 rounded-2xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 font-medium text-slate-700 flex justify-between items-center group"
                  >
                    <span>{option}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-500">←</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 text-slate-400 text-sm font-medium">
                السؤال {currentStep + 1} من {questions.length}
              </div>
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="text-7xl mb-6">
                {score >= questions.length / 2 ? "🎉" : "📚"}
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-2">
                {score >= questions.length / 2 ? "أحسنت يا بطل!" : "محاولة جيدة!"}
              </h2>
              <p className="text-slate-500 text-lg mb-8">
                لقد حصلت على <span className="font-bold text-indigo-600">{score}</span> من أصل <span className="font-bold">{questions.length}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/units" 
                  className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition shadow-lg"
                >
                  العودة للرئيسية
                </Link>
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg"
                >
                  إعادة الاختبار
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}