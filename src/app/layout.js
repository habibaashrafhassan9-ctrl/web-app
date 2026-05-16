import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

// إعداد خط احترافي يدعم العربية بشكل ممتاز
const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex",
});

export const metadata = {
  title: "منصة الجهاز الهضمي التعليمية",
  description: "تعلم كل شيء عن الجهاز الهضمي بطريقة تفاعلية وممتعة",
};

export default function RootLayout({ children }) {
  return (
    // ضبط اللغة العربية واتجاه النص من اليمين لليسار
    <html lang="ar" dir="rtl">
      <body
        className={`${ibmPlexSansArabic.variable} font-sans antialiased bg-slate-50 text-slate-900`}
      >
        {/* يمكنك إضافة Navbar ثابت هنا لكل الدروس */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                ج
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">
                هضمي<span className="text-blue-600">تِك</span>
              </span>
            </div>
            <div className="flex gap-6 text-sm font-medium text-slate-600">
              <a href="/units" className="hover:text-blue-600 transition">الوحدات</a>
              <a href="/about" className="hover:text-blue-600 transition">عن المنصة</a>
            </div>
          </div>
        </nav>

        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer بسيط */}
        <footer className="bg-white border-t border-slate-200 py-8">
          <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
            <p>© 2026 جميع الحقوق محفوظة - منصة تعليم الجهاز الهضمي</p>
          </div>
        </footer>
      </body>
    </html>
  );
}