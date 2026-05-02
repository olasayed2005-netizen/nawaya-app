import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#fefae0', direction: 'rtl' }}>
      
      {/* الجزء العلوي - الهوية البصرية */}
      <header className="bg-[#283618] py-16 px-6 text-center text-white rounded-b-[4rem] shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-5xl font-black mb-4 tracking-tight">بطاقة تعريفية</h1>
          <div className="w-8 h-1 bg-[#bc6c25] mx-auto mb-4 rounded-full"></div>
          <p className="text-[#dda15e] text-xl font-medium">منصة "نوعية" التعليمية - رؤية تكنولوجية معاصرة</p>
        </div>
      </header>

      {/* المحتوى - تكبير العرض max-w-5xl وإضافة تأثيرات الحركية */}
      <main className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-12">
        
        {/* 1. كرت بيانات الطالبة */}
        <section className="bg-white p-10 rounded-[2.5rem] shadow-xl border-t-10px border-[#bc6c25] transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="relative w-48 h-48 group shrink-0">
              <img 
                src="/personal-photo.jpg" 
                alt="علا سيد عبد الرحمن السيد" 
                className="w-full h-full object-cover rounded-3xl border-4 border-[#fefae0] shadow-md transition-transform duration-500 group-hover:rotate-3"
              />
              <div className="absolute inset-0 rounded-3xl border-2 border-[#bc6c25]/20"></div>
            </div>
            
            <div className="grow w-full">
              <h2 className="text-3xl font-black text-[#283618] mb-1">إعداد وتصميم</h2>
              <p className="text-[#bc6c25] font-bold text-md uppercase mb-8">الطالبة</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: "الاسم", value: "علا سيد عبد الرحمن السيد" },
                  { label: "الكلية", value: "كلية التربية النوعية" },
                  { label: "التخصص", value: "تكنولوجيا التعليم" },
                  { label: "الشعبة", value: "معلم حاسب" },
                  { label: "الفرقة", value: " الثالثة" },
                  { label: "الجامعة", value: "جامعة عين شمس" }
                ].map((item, index) => (
                  <div key={index} className="border-b border-[#fefae0] pb-3">
                    <span className="text-[#283618]/50 text-sm font-bold block mb-1">{item.label}</span>
                    <span className="text-[#283618] text-lg font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. كرت أهداف المنصة */}
        <section className="bg-white p-12 rounded-[2.5rem] shadow-lg border-r-12px border-[#dda15e] transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
          <h3 className="text-3xl font-black text-[#283618] mb-10 border-b-2 border-[#fefae0] pb-4">
            أهداف المنصة
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "توفير بيئة تعليمية تفاعلية لطلاب المرحلة الابتدائية.",
              "تبسيط مفاهيم الجغرافيا ومناخ مصر من خلال الوسائط.",
              "دمج التكنولوجيا الحديثة (Next.js) في المناهج الدراسية.",
              "تعزيز مهارات التعلم الذاتي لدى الطلاب عبر الاختبارات."
            ].map((goal, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-2xl transition-colors hover:bg-[#fefae0]/30">
                <div className="w-3 h-3 bg-[#bc6c25] rounded-full mt-2 shrink-0"></div>
                <p className="text-[#283618]/80 text-lg font-bold leading-relaxed">{goal}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. كرت الإشراف الأكاديمي */}
        <section className="bg-white p-12 rounded-[2.5rem] shadow-lg border-r-12px border-[#283618] transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
          <h3 className="text-3xl font-black text-[#283618] mb-10 border-b-2 border-[#fefae0] pb-4">
            الإشراف الأكاديمي
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center p-10 bg-[#fefae0]/50 rounded-[2.5rem] border border-[#283618]/5 transition-colors hover:bg-[#fefae0]/80">
            <div className="hidden sm:block w-2 h-24 bg-[#283618] ml-10 rounded-full"></div>
            <div>
              <p className="font-black text-[#bc6c25] text-2xl mb-6">قسم تكنولوجيا التعليم</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 text-[#283618]">
                <div className="group/name">
                  <p className="text-sm font-bold text-[#283618]/40 mb-2 transition-colors group-hover/name:text-[#bc6c25]">تحت اشراف:</p>
                  <p className="text-xl font-black italic">د\امل حسان</p>
                </div>
                <div className="group/name">
                  <p className="text-sm font-bold text-[#283618]/40 mb-2 transition-colors group-hover/name:text-[#bc6c25]">تحت اشراف  :</p>
                  <p className="text-xl font-black italic">د\محمد عادل</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      
      <footer className="py-12 text-center text-[#283618]/40 font-bold text-sm">
        <p>© 2026 تطبيق نوعية - جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}