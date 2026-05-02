import "./globals.css";
import Link from 'next/link';

// إعدادات العنوان والأيقونة
export const metadata = {
  title: "منصة نوعية التعليمية",
  description: "منصة تعليمية تابعة لكلية التربية النوعية",
  icons: {
    icon: "/favicon.ico", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="relative min-h-screen flex flex-col">
        
        {/* الهيدر */}
        <header className="flex justify-between items-center px-8 py-4 shadow-lg z-50" style={{background: '#bc6c25', color: 'white'}}>
          {/* شعار الكلية */}
          <div className="flex items-center">
            <img 
              src="/college-logo.png" 
              alt="شعار الكلية" 
              className="h-24 w-auto object-contain bg-white/10 p-2 rounded-xl" 
            />
          </div>

          {/* شعار القسم */}
          <div className="flex items-center">
            <img 
              src="/department-logo.png" 
              alt="شعار القسم" 
              className="h-24 w-auto object-contain bg-white/10 p-2 rounded-xl"
            />
          </div>
        </header>

        {/* المحتوى الرئيسي */}
        <main className="grow" style={{ paddingBottom: '120px' }}> 
          {children}
        </main>

        {/* الزر الثابت - تم إصلاح مكانه وحذف الـ import الزائد من هنا */}
        <Link 
          href="/" 
          className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 bg-[#dda15e] text-[#283618] px-10 py-2 rounded-t-3xl shadow-[0_-5px_15px_rgba(0,0,0,0.2)] border-t-4 border-white font-black text-base hover:bg-[#bc6c25] hover:text-white transition-all text-center"
          style={{ textDecoration: 'none' }}
        >
          الرئيسية
        </Link>

        {/* الفوتر */}
        <footer style={{background: '#283618', color: 'white', padding: '1.5rem 2.5rem'}} className="text-right w-full">
          <div className="max-w-7xl mx-auto">
            <p className="font-bold text-lg border-r-4 border-[#bc6c25] pr-4 inline-block">
              إعداد الطالبة: علا سيد
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}