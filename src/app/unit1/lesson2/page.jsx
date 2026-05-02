"use client";

import Image from "next/image";

export default function Lesson2() {
  const introText = "يُعد مناخ مصر مناخًا متنوعًا رغم موقعها في النطاق الصحراوي، ويرجع ذلك إلى عدة عوامل جغرافية وطبيعية تؤثر في توزيع الحرارة والأمطار والرياح. ومن أهم هذه العوامل: الموقع الفلكي، المسطحات المائية، ومظاهر السطح.";

  const egyptClimateSections = [
    { 
      title: "أولًا: الموقع الفلكي لمصر وتأثيره على المناخ", 
      content: "تقع مصر بين دائرتي عرض 22° و32° شمالًا، أي ضمن المنطقة المدارية الحارة.\n\nتأثير الموقع الفلكي:",
      list: [
        "يجعل المناخ حارًا صيفًا ومعتدلًا شتاءً.",
        "يؤدي إلى ارتفاع درجات الحرارة معظم شهور السنة.",
        "قلة سقوط الأمطار بسبب وقوعها بعيدًا عن مناطق الضغط المنخفض الاستوائي.",
        "طول فترة سطوع الشمس، مما يزيد من الإشعاع الشمسي."
      ],
      footer: "لذلك يُصنَّف مناخ مصر بأنه صحراوي حار في معظم أجزائه.",
      imageUrl: "/egypt-map.jpg" 
    },
    { 
      title: "ثانيًا: المسطحات المائية وتأثيرها على المناخ", 
      content: "تطل مصر على مسطحين مائيين مهمين هما: البحر المتوسط شمالًا، والبحر الأحمر شرقًا.\n\nتأثير المسطحات المائية:",
      list: [
        "تلطيف درجات الحرارة خاصة في المناطق الساحلية.",
        "زيادة نسبة الرطوبة بالقرب من السواحل.",
        "سقوط الأمطار الشتوية على السواحل الشمالية بسبب تأثير البحر المتوسط.",
        "تقليل المدى الحراري مقارنة بالمناطق الداخلية (مثل الصحراء)."
      ],
      footer: "لذلك نجد أن المدن الساحلية مثل الإسكندرية مناخها ألطف من المناطق الصحراوية.",
      imageUrl: "/seas.jpg"
    },
    { 
      title: "ثالثًا: مظاهر السطح وتأثيرها على المناخ", 
      content: "تتنوع مظاهر السطح في مصر بين جبال وهضاب وصحارى وسهول.\n\nتأثير مظاهر السطح:",
      list: [
        "الجبال: تعمل كحواجز تعترض الرياح، مما يؤثر على توزيع الأمطار.",
        "الهضاب والصحارى: تؤدي إلى ارتفاع درجات الحرارة نهارًا وانخفاضها ليلًا (مدى حراري كبير).",
        "وادي النيل: يساعد في تلطيف المناخ نسبيًا ويدعم النشاط الزراعي.",
        "الارتفاع: كلما زاد الارتفاع قلت درجة الحرارة."
      ],
      footer: "لذلك يختلف المناخ بين المناطق الجبلية والصحراوية والساحلية داخل مصر.",
      imageUrl: "/terrain.jpg"
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#fefae0', direction: 'rtl' }}>
      
      {/* Header */}
      <div className="relative mb-16">
        <div className="h-4 bg-[#bc6c25] w-full"></div>
        <div className="bg-[#283618] pt-12 pb-14 px-4 rounded-b-[60px] shadow-2xl flex flex-col items-center border-r-12px border-[#bc6c25]">
          <h1 className="text-white text-4xl md:text-5xl font-black mb-4 text-center">
            العوامل المؤثرة في مناخ مصر
          </h1>
          <div className="w-20 h-2 bg-[#bc6c25] rounded-full"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-24">
        
        {/* المقدمة */}
        <div className="bg-white p-8 rounded-2rem shadow-lg mb-12 border-r-8 border-[#283618]">
            <h2 className="text-2xl font-black text-[#bc6c25] mb-4 text-right">مقدمة </h2>
            <p className="text-xl text-[#283618] font-medium leading-relaxed">
                {introText}
            </p>
        </div>

        {/* أقسام الدرس */}
        <div className="flex flex-col gap-12">
          {egyptClimateSections.map((section, i) => (
            <div key={i} className="bg-white border-r-18px border-[#bc6c25] rounded-[3.5rem] shadow-2xl overflow-hidden">
              
              {/* صورة القسم */}
              <div className="h-72 bg-gray-100 relative">
                <Image 
                  src={section.imageUrl}
                  alt={section.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-8 md:p-12 text-right">
                <h3 className="text-3xl font-black mb-6 text-[#bc6c25]">
                  {section.title}
                </h3>

                <p className="text-xl text-[#283618] font-bold leading-relaxed whitespace-pre-line mb-6">
                  {section.content}
                </p>

                {section.list && (
                  <ul className="space-y-4 mb-8">
                    {section.list.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xl text-[#283618] font-medium">
                        <span className="w-2.5 h-2.5 bg-[#bc6c25] rounded-full mt-3 shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.footer && (
                  <div className="bg-[#fefae0] p-4 rounded-xl border-r-4 border-[#283618]">
                    <p className="text-lg text-[#283618] font-black italic">
                       {section.footer}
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
              فيديو ملخص عن العوامل المؤثرة في  مناخ مصر
            </h2>
          </div>
          
          <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden shadow-inner bg-black border-10px border-[#bc6c25]/20">
            <video 
              controls
              className="w-full h-full object-cover"
            >
              <source src="/egypt-climate-video.mp4" type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو
            </video>
          </div>
        </div>

      </div>
    </div>
  );
}