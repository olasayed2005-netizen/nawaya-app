"use client";

import Image from "next/image";

export default function Lesson4() {
  const introText = "تختلف حالة المناخ من مكان لآخر على سطح الأرض، لذلك قام العلماء بتقسيم الأرض إلى مناطق تُعرف باسم الأقاليم المناخية، بحيث يتميز كل إقليم بخصائص مناخية متشابهة مثل درجة الحرارة والأمطار والرياح.";

  const climateSections = [
    {
      title: "أولًا: تعريف الأقاليم المناخية",
      content: "الأقاليم المناخية هي مناطق جغرافية تتشابه في خصائص المناخ العامة مثل الحرارة، والأمطار، والضغط الجوي، والرياح على مدى فترة طويلة من الزمن. ويعتمد هذا التقسيم على علم الجغرافيا وعلى نظم تصنيف المناخ مثل تصنيف كوبن للمناخ.",
    },
    {
      title: "ثانيًا: أهمية الأقاليم المناخية",
      points: [
        "تساعد في فهم توزيع المناخ على سطح الأرض.",
        "تفيد في الزراعة واختيار المحاصيل المناسبة لكل منطقة.",
        "تساعد في التخطيط العمراني والبشري.",
        "توضح العلاقة بين الإنسان والبيئة."
      ],
    },
    {
      title: "ثالثًا: أنواع الأقاليم المناخية في العالم",
      isListSection: true,
      subSections: [
        {
          name: "1. الإقليم الاستوائي",
          details: ["حرارة مرتفعة طوال العام.", "أمطار غزيرة طوال السنة.", "غابات كثيفة."]
        },
        {
          name: "2. الإقليم المداري",
          details: ["فصل مطير وآخر جاف.", "حرارة مرتفعة نسبيًا.", "ينتشر في مناطق السافانا."]
        },
        {
          name: "3. الإقليم الصحراوي",
          details: ["حرارة مرتفعة نهارًا ومنخفضة ليلًا.", "أمطار نادرة جدًا.", "نباتات قليلة."]
        },
        {
          name: "4. الإقليم المعتدل",
          details: ["فصول أربعة واضحة.", "مناخ معتدل مناسب للزراعة والسكن."]
        },
        {
          name: "5. الإقليم البارد أو القطبي",
          details: ["درجات حرارة منخفضة جدًا.", "شتاء طويل وقارس.", "أمطار على شكل ثلوج."]
        }
      ],
    },
    {
      title: "رابعًا: الأقاليم المناخية في مصر",
      content: "تقع مصر ضمن الإقليم الصحراوي الحار في معظم أجزائها، لكن يوجد تنوع بسيط:",
      points: [
        "الساحل الشمالي: مناخ معتدل نسبيًا.",
        "الصحراء: مناخ شديد الجفاف.",
        "جنوب مصر: درجات حرارة أعلى."
      ],
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#fefae0', direction: 'rtl' }}>
      
      {/* Header */}
      <div className="relative mb-16">
        <div className="h-4 bg-[#bc6c25] w-full"></div>
        <div className="bg-[#283618] pt-12 pb-14 px-4 rounded-b-[60px] shadow-2xl flex flex-col items-center border-r-12px border-[#bc6c25]">
          <h1 className="text-white text-4xl md:text-5xl font-black mb-4 text-center">
            الأقاليم المناخية
          </h1>
          <div className="w-20 h-2 bg-[#bc6c25] rounded-full"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-24">
        
        {/* المقدمة */}
        <div className="bg-white p-8 rounded-2rem shadow-lg mb-8 border-r-8 border-[#283618]">
          <h2 className="text-2xl font-black text-[#bc6c25] mb-4 text-right">المقدمة</h2>
          <p className="text-xl text-[#283618] font-medium leading-relaxed">
            {introText}
          </p>
        </div>

        {/* الصورة الرئيسية المعبرة للدرس بالكامل */}
        <div className="mb-12 rounded-[3.5rem] overflow-hidden shadow-2xl border-b-8 border-[#bc6c25] h-400px relative">
            <Image 
                src="/climate-main.jpg" 
                alt="الأقاليم المناخية في العالم"
                fill
                className="object-cover"
            />
        </div>

        {/* المحتوى المنسدل - الأجزاء النصية */}
        <div className="flex flex-col gap-8">
          {climateSections.map((section, i) => (
            <div key={i} className="bg-white border-r-18px border-[#bc6c25] rounded-[2.5rem] shadow-xl overflow-hidden p-8 md:p-10">
              
              <div className="text-right">
                <h3 className="text-3xl font-black mb-6 text-[#bc6c25]">
                  {section.title}
                </h3>
                
                {section.content && (
                  <p className="text-xl text-[#283618] font-bold mb-6 leading-relaxed">
                    {section.content}
                  </p>
                )}

                {/* قائمة النقاط (الأهمية ومصر) */}
                {section.points && (
                  <ul className="space-y-4 mb-6">
                    {section.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xl text-[#283618] font-medium">
                        <span className="w-3 h-3 bg-[#bc6c25] rounded-full mt-2.5 shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* أنواع الأقاليم منسدلة نصياً */}
                {section.isListSection && section.subSections && (
                  <div className="flex flex-col gap-6 mt-4 pr-2">
                    {section.subSections.map((sub, idx) => (
                      <div key={idx} className="border-b border-[#fefae0] pb-4 last:border-0">
                        <h4 className="text-2xl font-black text-[#283618] mb-2">{sub.name}</h4>
                        <ul className="pr-6 space-y-1">
                          {sub.details.map((detail, dIdx) => (
                            <li key={dIdx} className="text-lg text-[#283618] font-semibold flex items-center gap-2">
                              <span className="w-2 h-2 bg-[#bc6c25] rounded-full"></span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* فيديو تعليمي واحد في نهاية الصفحة */}
        <div className="mt-20 bg-[#283618] p-10 rounded-[4rem] shadow-2xl">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <div className="w-4 h-4 bg-[#bc6c25] rounded-full"></div>
            <h2 className="text-white text-3xl font-black text-center">
              فيديو تعليمي: الأقاليم المناخية 
            </h2>
          </div>
          
          <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden shadow-inner bg-black border-10px border-[#bc6c25]/20">
            <video 
              controls
              className="w-full h-full object-cover"
            >
              <source src="/climate-video.mp4" type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو
            </video>
          </div>
        </div>

      </div>
    </div>
  );
}