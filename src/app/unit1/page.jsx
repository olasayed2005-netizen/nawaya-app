import Link from 'next/link';

export default function Unit1() {
  const topics = [
    { title: "الموضوع 1: الطقس والمناخ", href: "/unit1/lesson1" },
    { title: "الموضوع 2: عوامل المناخ", href: "/unit1/lesson2" },
    { title: "الموضوع 3: الفصول المناخية", href: "/unit1/lesson3" },
    { title: "الموضوع 4: الأقاليم المناخية", href: "/unit1/lesson4" },
  ];

  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        background: '#fefae0', 
        direction: 'rtl' 
      }}
    >
      {/* الهيدر المنحني */}
      <header className="bg-[#283618] py-12 px-6 text-center text-white rounded-b-[3.5rem] shadow-2xl relative">
        <div className="relative z-10">
          <h1 className="text-4xl font-black mb-4 tracking-tight">الوحدة الأولى</h1>
          <div className="w-16 h-1.5 bg-[#bc6c25] mx-auto mb-4 rounded-full"></div>
          <h2 className="text-[#dda15e] text-2xl font-bold opacity-90">
            مصر موقع متميز وطبيعة متنوعة
          </h2>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* الكارت الكبير الثابت (الحاوي لكل شيء) */}
        <section className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border-r-[15px border-[#bc6c25]">
          <div className="p-12">
            {/* رأس الكارت الكبير */}
            <div className="mb-10">
              <h3 className="text-5xl font-black text-[#283618] mb-6 tracking-tight">الدرس الثالث: مناخ مصر</h3>
              <p className="text-[#283618]/70 text-2xl leading-relaxed font-medium mb-10 border-b pb-10 border-[#fefae0]">
                استكشف العوامل المؤثرة في الجو وفصول السنة الأربعة في مصر، وتعرف على الفرق بين الطقس والمناخ وكيف يتغيران.
              </p>
            </div>

            {/* قائمة المواضيع داخل الكارت الكبير */}
            <div className="space-y-8">
              {/* تم تغيير اللون هنا إلى text-[#bc6c25] */}
              <h4 className="text-[#bc6c25] font-black text-3xl mb-8 flex items-center gap-3">
                <span className="w-2.5 h-10 bg-[#283618] rounded-full"></span>
                مواضيع الدرس:
              </h4>
              
              {topics.map((topic, index) => (
                <Link 
                  key={index} 
                  href={topic.href} 
                  className="block group" 
                  style={{ textDecoration: 'none' }}
                >
                  {/* كروت المواضيع المكبرة */}
                  <div className="bg-[#f8f9fa] p-10 rounded-[2.5rem] border-2 border-transparent flex justify-between items-center transform transition-all duration-300 group-hover:scale-[1.05] group-hover:shadow-2xl group-hover:bg-[#bc6c25] group-hover:border-[#bc6c25]">
                    <div className="flex items-center gap-8">
                      <div className="w-16 h-16 bg-[#283618] text-white rounded-2xl flex items-center justify-center font-black text-3xl transition-colors group-hover:bg-white group-hover:text-[#bc6c25]">
                        {index + 1}
                      </div>
                      <span className="text-3xl font-bold text-[#283618] group-hover:text-white transition-colors">
                        {topic.title}
                      </span>
                    </div>
                    <div className="text-4xl text-[#bc6c25] transform transition-all group-hover:translate-x--15px group-hover:text-white">
                      ←
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* مساحة للزر الثابت في أسفل الصفحة */}
      <div className="h-24"></div>
    </div>
  );
}