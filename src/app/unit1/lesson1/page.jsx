"use client";

import Image from "next/image";

export default function Lesson1() {
  const weatherSections = [
    { title: "أولًا: التعريف العلمي للطقس", content: "يُعرَّف الطقس بأنه حالة الغلاف الجوي في مكان معين خلال فترة زمنية قصيرة، ويتم تحديده من خلال مجموعة من العناصر مثل درجة الحرارة، والرطوبة، والرياح، والضغط الجوي، والهطول. كما يُعرَّف أيضًا بأنه الحالة التي يكون عليها الجو من حرارة وضغط ورياح ورطوبة وتساقط خلال يوم أو عدة أيام قليلة." },
    { title: "ثانيًا: التعريف في علم الجغرافيا", content: "في الجغرافيا، يشير الطقس إلى: التغيرات اليومية التي تحدث في طبقة الغلاف الجوي القريبة من سطح الأرض (التروبوسفير)، وهي الطبقة التي تحدث فيها معظم الظواهر الجوية مثل الأمطار والرياح والسحب." },
    { title: "ثالثًا: عناصر الطقس الأساسية", list: ["درجة الحرارة", "الضغط الجوي", "الرطوبة", "الرياح", "السحب والهطول (مثل المطر والثلج)"], footer: "وهذه العناصر مجتمعة تحدد حالة الطقس في أي وقت ومكان." },
    { title: "رابعًا: خصائص الطقس", list: ["يتغير بسرعة (قد يتغير خلال ساعات أو أيام).", "يختلف من مكان لآخر.", "يعتمد على عوامل مثل موقع الشمس واختلاف درجات الحرارة بين المناطق."] },
    { title: "خامسًا: الفرق بين الطقس والمناخ", content: "الطقس: حالة الجو لفترة قصيرة (يوم أو أيام).\nالمناخ: متوسط حالة الطقس لفترة طويلة قد تصل إلى 30 سنة." },
    { title: "سادسًا: أهمية دراسة الطقس", list: ["معرفة حالة الجو اليومية (ملابس – سفر – زراعة).", "حماية الإنسان من الكوارث الطبيعية مثل العواصف.", "تنظيم النقل الجوي والبحري."] }
  ];

  const climateSections = [
    { title: "أولًا: التعريف العلمي للمناخ", content: "يُعرَّف المناخ بأنه متوسط حالة الطقس في منطقة معينة خلال فترة زمنية طويلة، عادة لا تقل عن 30 سنة، ويشمل ذلك متوسط درجات الحرارة، وكميات الأمطار، والرياح، والرطوبة.\nوفي علم الجغرافيا، يُقصد بالمناخ الأنماط العامة والمستمرة للظروف الجوية التي تميز إقليمًا معينًا." },
    { title: "ثانيًا: الفرق بين الطقس والمناخ", content: "الطقس: حالة الجو لفترة قصيرة (ساعات أو أيام).\nالمناخ: متوسط حالة الجو لفترة طويلة (سنوات طويلة).", footer: "مثال: قد يكون الطقس اليوم ممطرًا، لكن المناخ العام للمنطقة صحراوي." },
    { title: "ثالثًا: عناصر المناخ", content: "يتكون المناخ من نفس عناصر الطقس، لكنها تُدرس على المدى الطويل، وأهمها:", list: ["درجة الحرارة", "الضغط الجوي", "الرياح", "الرطوبة", "التساقط (الأمطار، الثلوج)"] },
    { title: "رابعًا: العوامل المؤثرة في المناخ", content: "يتأثر المناخ بعدة عوامل، منها:", list: ["الموقع الفلكي (دوائر العرض): كلما اقتربنا من خط الاستواء ارتفعت الحرارة.", "الارتفاع عن سطح البحر: تقل درجة الحرارة كلما زاد الارتفاع.", "القرب أو البعد عن المسطحات المائية: المناطق الساحلية مناخها معتدل مقارنة بالداخلية.", "التضاريس: مثل الجبال التي تؤثر على سقوط الأمطار.", "الرياح والتيارات البحرية: تؤثر في نقل الحرارة والرطوبة."] },
    { title: "خامسًا: أنواع المناخ", list: ["المناخ الاستوائي (حار ممطر)", "المناخ الصحراوي (حار جاف)", "المناخ المعتدل", "المناخ القطبي (شديد البرودة)"] },
    { title: "سادسًا: أهمية دراسة المناخ", list: ["تساعد في التخطيط الزراعي واختيار المحاصيل.", "تؤثر على توزيع السكان على سطح الأرض.", "مهمة في مجالات البناء والطاقة.", "تساعد في فهم التغيرات البيئية مثل التغير المناخي."] },
    { title: "سابعًا: التغير المناخي", content: "يشير التغير المناخي إلى التغيرات طويلة المدى في درجات الحرارة وأنماط الطقس، ويرتبط بشكل كبير بزيادة الغازات الدفيئة نتيجة الأنشطة البشرية." }
  ];

  const videoCards = [
    { 
      title: "الطقس", 
      desc: "وصف حالة الجو خلال فترة زمنية قصيرة (يوم، أسبوع، شهر).", 
      videoSrc: "/weather.mp4", 
      imageUrl: "/weather.jpg",
      sections: weatherSections
    },
    { 
      title: "المناخ", 
      desc: "وصف حالة الجو خلال فترة زمنية طويلة (فصل، سنة).", 
      videoSrc: "/climate.mp4", 
      imageUrl: "/climate.jpg",
      sections: climateSections
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#fefae0', direction: 'rtl' }}>
      
      {/* Header */}
      <div className="relative mb-16">
        <div className="h-4 bg-[#bc6c25] w-full"></div>
        <div className="bg-[#283618] pt-12 pb-14 px-4 rounded-b-60px shadow-2xl flex flex-col items-center border-r-12px border-[#bc6c25]">
          <h1 className="text-white text-4xl md:text-6xl font-black mb-4 text-center">
            مفهوم الطقس والمناخ
          </h1>
          <div className="w-20 h-2 bg-[#bc6c25] rounded-full"></div>
        </div>
      </div>

      <div className="flex flex-col gap-16 max-w-5xl mx-auto px-6 pb-24">
        
        {videoCards.map((card, i) => (
          <div key={i} className="bg-white border-r-18px border-[#bc6c25] rounded-[3.5rem] shadow-2xl overflow-hidden">
            
            {/* الصورة */}
            <div className="h-80 bg-gray-100 relative">
              <Image 
                src={card.imageUrl}
                alt={card.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="p-8 md:p-12">
              <h3 className="text-4xl font-black mb-6 text-[#bc6c25] text-center">
                {card.title}
              </h3>

              <p className="text-2xl leading-relaxed text-[#283618] font-bold mb-12 px-8 text-center bg-[#fefae0] py-4 rounded-2xl border-dashed border-2 border-[#bc6c25]">
                {card.desc}
              </p>

              {/* المحتوى النصي المنسدل */}
              <div className="flex flex-col gap-10 mb-12">
                {card.sections.map((section, idx) => (
                  <div key={idx} className="border-b-2 border-[#fefae0] pb-8 last:border-0">
                    <h4 className="text-2xl font-black text-[#bc6c25] mb-4">
                      {section.title}
                    </h4>
                    
                    {section.content && (
                      <p className="text-xl text-[#283618] font-medium leading-relaxed whitespace-pre-line mb-4">
                        {section.content}
                      </p>
                    )}

                    {section.list && (
                      <ul className="space-y-3 mb-4">
                        {section.list.map((item, liIdx) => (
                          <li key={liIdx} className="flex items-start gap-3 text-xl text-[#283618] font-medium">
                            <span className="w-2 h-2 bg-[#bc6c25] rounded-full mt-3 shrink-0"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.footer && (
                      <p className="text-lg text-[#bc6c25] font-bold mt-2 italic">
                        {section.footer}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* الفيديو */}
              <div className="mt-6 border-t-4 border-[#fefae0] pt-10 text-right">
                <div className="flex items-center gap-3 mb-6 bg-[#283618] w-fit px-6 py-2 rounded-full text-white">
                  <div className="w-3 h-3 bg-[#bc6c25] rounded-full animate-pulse"></div>
                  <p className="text-lg font-black">
                    فيديو توضيحي لدرس {card.title}
                  </p>
                </div>

                <div className="aspect-video w-full rounded-[3rem] overflow-hidden shadow-2xl bg-black border-8px border-[#fefae0]">
                  <video 
                    controls
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={card.videoSrc} type="video/mp4" />
                    متصفحك لا يدعم تشغيل الفيديو
                  </video>
                </div>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}