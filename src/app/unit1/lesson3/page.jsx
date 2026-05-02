"use client";

import Image from "next/image";

export default function Lesson3() {
  const introText = "تتميز مصر بمناخ صحراوي في معظمه، لكن هذا المناخ يتغير على مدار العام وفقًا لتتابع الفصول الأربعة: الشتاء، الربيع، الصيف، والخريف. ويؤثر كل فصل في درجات الحرارة ونسبة الأمطار ونشاط الإنسان.";

  const seasonsData = [
    {
      title: "أولًا: فصل الشتاء (ديسمبر – فبراير)",
      description: "يُعد الشتاء أبرد فصول السنة في مصر.",
      characteristics: [
        "انخفاض درجات الحرارة خاصة في شمال البلاد.",
        "سقوط أمطار خفيفة إلى متوسطة على السواحل الشمالية.",
        "طقس معتدل في جنوب مصر.",
        "زيادة الرطوبة أحيانًا في المناطق الساحلية."
      ],
      example: "مثال: الإسكندرية والدلتا تشهدان أمطارًا شتوية أكثر من باقي المناطق.",
      imageUrl: "/winter.jpg"
    },
    {
      title: "ثانيًا: فصل الربيع (مارس – مايو)",
      description: "هو فصل انتقالي بين البرودة والحرارة.",
      characteristics: [
        "ارتفاع تدريجي في درجات الحرارة.",
        "نشاط الرياح الخماسينية (رياح محملة بالأتربة).",
        "طقس متقلب بين الحرارة والاعتدال.",
        "قلة الأمطار بشكل عام."
      ],
      example: "يُعتبر الربيع فصلًا غير مستقر مناخيًا في مصر.",
      imageUrl: "/spring.jpg"
    },
    {
      title: "ثالثًا: فصل الصيف (يونيو – أغسطس)",
      description: "يُعد الصيف أكثر الفصول حرارة في مصر.",
      characteristics: [
        "ارتفاع شديد في درجات الحرارة خاصة في جنوب مصر.",
        "طقس جاف في أغلب المناطق.",
        "زيادة سطوع الشمس.",
        "ارتفاع الإحساس بالحرارة في المناطق الداخلية مقارنة بالسواحل."
      ],
      example: "المدن الساحلية تكون ألطف نسبيًا بسبب تأثير المسطحات المائية مثل البحر المتوسط.",
      imageUrl: "/summer.jpg"
    },
    {
      title: "رابعًا: فصل الخريف (سبتمبر – نوفمبر)",
      description: "هو فصل انتقال بين الصيف والشتاء.",
      characteristics: [
        "انخفاض تدريجي في درجات الحرارة.",
        "طقس معتدل في أغلب المناطق.",
        "احتمال سقوط أمطار خفيفة في نهاية الفصل.",
        "بداية تحسن الجو بعد حرارة الصيف."
      ],
      example: "يُعتبر من أكثر الفصول اعتدالًا في مصر.",
      imageUrl: "/autumn.jpg"
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#fefae0', direction: 'rtl' }}>
      
      {/* Header */}
      <div className="relative mb-16">
        <div className="h-4 bg-[#bc6c25] w-full"></div>
        <div className="bg-[#283618] pt-12 pb-14 px-4 rounded-b-[60px] shadow-2xl flex flex-col items-center border-r-12px border-[#bc6c25]">
          <h1 className="text-white text-4xl md:text-5xl font-black mb-4 text-center">
            الفصول المناخية في مصر
          </h1>
          <div className="w-20 h-2 bg-[#bc6c25] rounded-full"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-24">
        
        {/* المقدمة */}
        <div className="bg-white p-8 rounded-2rem shadow-lg mb-12 border-r-8 border-[#283618]">
            <h2 className="text-2xl font-black text-[#bc6c25] mb-4 text-right">المقدمة</h2>
            <p className="text-xl text-[#283618] font-medium leading-relaxed">
                {introText}
            </p>
        </div>

        {/* فصول السنة - عرض رأسي */}
        <div className="flex flex-col gap-12">
          {seasonsData.map((season, i) => (
            <div key={i} className="bg-white border-r-18px border-[#bc6c25] rounded-[3.5rem] shadow-2xl overflow-hidden">
              
              {/* صورة الفصل */}
              <div className="h-80 bg-gray-100 relative">
                <Image 
                  src={season.imageUrl}
                  alt={season.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-8 md:p-12 text-right">
                <h3 className="text-3xl font-black mb-4 text-[#bc6c25]">
                  {season.title}
                </h3>
                
                <p className="text-2xl text-[#283618] font-bold mb-6">
                    {season.description}
                </p>

                <div className="mb-6">
                    <h4 className="text-xl font-black text-[#bc6c25] mb-3">خصائصه:</h4>
                    <ul className="space-y-4">
                        {season.characteristics.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xl text-[#283618] font-medium">
                            <span className="w-2.5 h-2.5 bg-[#bc6c25] rounded-full mt-3 shrink-0"></span>
                            <span>{point}</span>
                        </li>
                        ))}
                    </ul>
                </div>

                {season.example && (
                  <div className="bg-[#fefae0] p-5 rounded-2xl border-r-4 border-[#283618] mt-4">
                    <p className="text-lg text-[#283618] font-black italic">
                        {season.example}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* فيديو واحد في آخر الصفحة */}
        <div className="mt-20 bg-[#283618] p-10 rounded-[4rem] shadow-2xl">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <div className="w-4 h-4 bg-[#bc6c25] rounded-full animate-ping"></div>
            <h2 className="text-white text-3xl font-black text-center">
              فيديو تعليمي: سبب حدوث الفصول المناخية
            </h2>
          </div>
          
          <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden shadow-inner bg-black border-10px border-[#bc6c25]/20">
            <video 
              controls
              className="w-full h-full object-cover"
            >
              <source src="/seasons-egypt.mp4" type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو
            </video>
          </div>
        </div>

      </div>
    </div>
  );
}