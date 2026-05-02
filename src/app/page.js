import Link from 'next/link';

export default function HomePage() {
  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        background: '#fefae0', 
        direction: 'rtl' 
      }}
    >
      {/* الجزء العلوي - تم تصغيره py-12 بدلاً من py-20 */}
      <header className="bg-[#283618] py-12 px-6 text-center text-white rounded-b-[3.5rem] shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          {/* تم تصغير الخط إلى text-4xl بدلاً من 5xl */}
          <h1 className="text-4xl font-black mb-4 tracking-tight">منصة نوعية التعليمية</h1>
          <div className="w-12 h-1.5 bg-[#bc6c25] mx-auto mb-4 rounded-full"></div>
          {/* تم تصغير الوصف إلى text-lg بدلاً من xl */}
          <p className="text-[#dda15e] text-lg max-w-xl mx-auto font-medium leading-relaxed opacity-90">
            مرحباً بك يا بطل! استكشف دروسك، تفاعل مع الوسائط، واستعد للاختبارات في مادة الدراسات الاجتماعية.
          </p>
        </div>
      </header>

      {/* أزرار الانتقال السريع - الكروت فوق بعضها بتصميم أكبر */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col gap-12">
          
          {/* بطاقة الدروس */}
          <Link href="/unit1" className="group" style={{ textDecoration: 'none' }}>
            <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl cursor-pointer border border-[#283618]/5">
              <div className="bg-[#bc6c25] py-4 px-10">
                <span className="text-white font-black tracking-widest text-sm">وحدة تعليمية</span>
              </div>
              <div className="p-12">
                <h2 className="text-4xl font-black text-[#283618]">المحتوى التعليمي</h2>
                <p className="text-[#283618]/70 mt-6 text-xl leading-relaxed font-bold">
                  ابدأ رحلتك التعليمية مع الوحدة الأولى: مصر موقع متميز وطبيعة متنوعة واستكشف كنوز بلادنا.
                </p>
                <div className="mt-8 flex items-center gap-2 font-black text-[#bc6c25] transition-all group-hover:gap-4">
                  <span>تصفح الدروس الآن</span>
                  <span className="text-2xl">←</span>
                </div>
              </div>
            </div>
          </Link>

          {/* بطاقة الاختبارات */}
          <Link href="/exam" className="group" style={{ textDecoration: 'none' }}>
            <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl cursor-pointer border border-[#283618]/5">
              <div className="bg-[#283618] py-4 px-10">
                <span className="text-white font-black tracking-widest text-sm">تقييم مستمر</span>
              </div>
              <div className="p-12">
                <h2 className="text-4xl font-black text-[#283618]">مركز الاختبارات</h2>
                <p className="text-[#283618]/70 mt-6 text-xl leading-relaxed font-bold">
                  هل أنت مستعد للتحدي؟ اختبر معلوماتك بعد كل درس وحاول الحصول على وسام الدرجة النهائية!
                </p>
                <div className="mt-8 flex items-center gap-2 font-black text-[#283618] transition-all group-hover:gap-4">
                  <span>ابدأ الاختبار الآن</span>
                  <span className="text-2xl">←</span>
                </div>
              </div>
            </div>
          </Link>

          {/* بطاقة عن المنصة */}
          <Link href="/about" className="group" style={{ textDecoration: 'none' }}>
            <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl cursor-pointer border border-[#283618]/5">
              <div className="bg-[#dda15e] py-4 px-10">
                <span className="text-[#283618] font-black tracking-widest text-sm">عن المنصة</span>
              </div>
              <div className="p-12">
                <h2 className="text-4xl font-black text-[#283618]">عن نوعية</h2>
                <p className="text-[#283618]/70 mt-6 text-xl leading-relaxed font-bold">
                  تعرف على رؤية المنصة في دمج التكنولوجيا بالتعليم وكيف تساهم في تطوير مهاراتك للمستقبل.
                </p>
                <div className="mt-8 flex items-center gap-2 font-black text-[#dda15e] transition-all group-hover:gap-4">
                  <span>اكتشف المزيد</span>
                  <span className="text-2xl">←</span>
                </div>
              </div>
            </div>
          </Link>

        </div>
      </main>

      {/* التذييل (Footer) */}
      <footer className="py-12 text-center text-[#283618]/40 font-bold text-sm">
        <p>© 2026 تطبيق نوعية - مشروع مادة تكنولوجيا التعليم</p>
      </footer>
    </div>
  );
}
