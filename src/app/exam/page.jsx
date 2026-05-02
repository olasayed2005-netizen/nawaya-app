"use client";
import React, { useState } from 'react';

export default function ExamCenter() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const allQuestions = {
    "1": [
      { question: "وصف حالة الجو خلال فترة زمنية قصيرة قد تكون يومًا أو أسبوعًا أو شهرًا ....؟", options: ["الاقليم المناخي", "الطقس", "المناخ"], answer: "الطقس" },
      { question: "وصف حالة الجو خلال فترة زمنية طويلة قد تكون فصلًا أو سنة ....؟", options: ["الاقليم المناخي", "الطقس", "المناخ"], answer: "المناخ" }
    ],
    "2": [
      { question: "هو السبب في وقوع معظم مساحة مصر في الإقليم الصحراوي الحار؟", options: ["البعد عن المسطحات المائية", "مظاهر السطح", "الموقع الفلكي "], answer: "الموقع الفلكي " },
      { question: "يتاثر مناخ مصر بعدة عوامل منها؟", options: ["المناخ والطقس", "الاقليم المناخي", "مظاهر السطح"], answer: "مظاهر السطح" }
    ],
    "3": [
      { question: "عدد فصول السنة ", options: ["3", "4", "5"], answer: "4" },
      { question: "زيادة الرطوبة أحيانًا في المناطق الساحلية من خصائص فصل ؟", options: ["الخريف", "الشتاء", "الربيع", "الصيف"], answer: "الشتاء" }
    ],
    "4": [
      { question: "إقليم مناخ البحر المتوسط يقع في ؟", options: ["شمال مصر ", "جنوب مصر", "شرق مصر"], answer: "شمال مصر" },
      { question: "مناطق جغرافية تتشابه في خصائص المناخ العامة مثل الحرارة، والأمطار، والضغط الجوي، والرياح على مدى فترة طويلة من الزمن ؟", options: ["اهمية الاقليم ", "الاقليم المناخي ", "الطقس", "المناخ"], answer: "الاقليم المناخي " }
    ],
    "final": [
      { question: "مساحة من الأرض لها نفس الخصائص المناخية من حيث الحرارة والرياح والمطر؟", options: ["الاقليم المناخي", "الطقس", "المناخ"], answer: "الاقليم المناخي" },
      { question: "يحدث حينما تتعامد الشمس على دائرة الاستواء في فصلي الربيع و...؟", options: ["الصيف", "الشتاء", "الخريف"], answer: "الخريف" },
      { question: "هو السبب في وقوع معظم مساحة مصر في الإقليم الصحراوي الحار؟", options: ["البعد عن المسطحات المائية", "مظاهر السطح", "الموقع الفلكي "], answer: "الموقع الفلكي " },
      { question: "يتاثر مناخ مصر بعدة عوامل منها؟", options: ["المناخ والطقس", "الاقليم المناخي", "مظاهر السطح"], answer: "مظاهر السطح" },
      { question: "عدد فصول السنة ", options: ["3", "4", "5"], answer: "4" },
      { question: "إقليم مناخ البحر المتوسط يقع في ؟", options: ["شمال مصر ", "جنوب مصر", "شرق مصر"], answer: "شمال مصر" },
      { question: "زيادة الرطوبة أحيانًا في المناطق الساحلية من خصائص فصل ؟", options: ["الخريف", "الشتاء", "الربيع", "الصيف"], answer: "الشتاء" },
      { question: "مناطق جغرافية تتشابه في خصائص المناخ العامة مثل الحرارة، والأمطار، والضغط الجوي، والرياح على مدى فترة طويلة من الزمن ؟", options: ["اهمية الاقليم ", "الاقليم المناخي ", "الطقس", "المناخ"], answer: "الاقليم المناخي " }
    ]
  };

  const topics = [
    { id: "1", title: "الموضوع الأول", hex: "#bc6c25" },
    { id: "2", title: "الموضوع الثاني", hex: "#606c38" },
    { id: "3", title: "الموضوع الثالث", hex: "#dda15e" },
    { id: "4", title: "الموضوع الرابع", hex: "#283618" },
  ];

  const startQuiz = (id) => {
    setSelectedTopic(id);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setFeedback(null);
  };

  const handleAnswer = (selected) => {
    if (feedback) return;
    const currentQuestions = allQuestions[selectedTopic];
    if (selected === currentQuestions[currentQuestion].answer) {
      setFeedback('correct');
      setScore(score + 1);
    } else {
      setFeedback('wrong');
    }
    setTimeout(() => {
      const next = currentQuestion + 1;
      if (next < currentQuestions.length) {
        setCurrentQuestion(next);
        setFeedback(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  if (showResult) {
    const isPassed = score >= 2;
    return (
      <div className="min-h-screen bg-[#fefae0] flex items-center justify-center p-6 text-center" dir="rtl">
        <div className="bg-white p-12 rounded-4xl shadow-2xl max-w-md w-full border-b-8" style={{ borderBottomColor: isPassed ? '#606c38' : '#bc6c25' }}>
          <h2 className="text-3xl font-black mb-4" style={{ color: isPassed ? '#606c38' : '#bc6c25' }}>
            {isPassed ? "أحسنت يا بطل!" : "راجع أخطاءك"}
          </h2>
          <p className="text-xl font-bold text-[#283618] mb-6">
            {isPassed 
              ? "لقد اجتزت الاختبار بنجاح باهر" 
              : "ارجع للنقطة الذي أخطأت فيها لتتحسن أكثر"}
          </p>
          <div className="text-6xl font-black my-6" style={{ color: isPassed ? '#606c38' : '#bc6c25' }}>
            {score} من {allQuestions[selectedTopic].length}
          </div>
        </div>
      </div>
    );
  }

  if (selectedTopic) {
    const currentQuestions = allQuestions[selectedTopic];
    return (
      <div className="min-h-screen bg-[#fefae0] flex items-center justify-center p-4" dir="rtl">
        <div className="bg-white w-full max-w-lg rounded-4xl shadow-2xl p-8 border-b-8" style={{ borderBottomColor: '#dda15e' }}>
          <div className="text-center">
             <div className="h-12 mb-4 font-bold text-xl">
                {feedback === 'correct' && <span className="text-green-600">صح ✅</span>}
                {feedback === 'wrong' && <span className="text-red-600">خطأ ❌</span>}
             </div>
            <h2 className="text-2xl font-bold text-[#283618] mb-8">{currentQuestions[currentQuestion].question}</h2>
            <div className="grid gap-4">
              {currentQuestions[currentQuestion].options.map((opt, i) => (
                <button
                  key={i}
                  disabled={!!feedback}
                  onClick={() => handleAnswer(opt)}
                  className="p-4 rounded-xl border-2 font-bold transition-all"
                  style={{ 
                    backgroundColor: feedback && opt === currentQuestions[currentQuestion].answer ? '#606c38' : 'white', 
                    color: feedback && opt === currentQuestions[currentQuestion].answer ? 'white' : 'black',
                    borderColor: '#eee'
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fefae0]" dir="rtl">
      <header className="bg-[#283618] pt-16 pb-12 px-6 rounded-b-[60px] shadow-2xl border-t-15px border-[#bc6c25] text-center mb-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-white text-4xl md:text-5xl font-black mb-4">مركز الاختبارات التفاعلية</h1>
          <div className="w-24 h-2 bg-[#bc6c25] mx-auto rounded-full mb-6"></div>
          <p className="text-[#dda15e] text-xl font-bold">مصر موقع متميز وطبيعة متنوعة</p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 gap-6">
          {topics.map((topic) => (
            <button 
              key={topic.id} 
              onClick={() => startQuiz(topic.id)} 
              className="group transition-transform hover:-translate-y-1 w-full"
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <div 
                className="bg-white p-8 rounded-4xl shadow-lg border-t-8 flex flex-row justify-between items-center"
                style={{ borderTopColor: topic.hex }}
              >
                <p className="font-bold text-xl" style={{ color: '#bc6c25' }}>{topic.title}</p>
                <span className="text-[#283618] font-black">ابدأ الآن ←</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button 
            onClick={() => startQuiz('final')} 
            className="w-full bg-[#283618] p-10 rounded-4xl text-white shadow-xl hover:scale-[1.01] transition-transform border-none cursor-pointer"
          >
             <h2 className="text-3xl font-black mb-4">الاختبار الشامل</h2>
             <span className="bg-[#bc6c25] px-8 py-2 rounded-full font-bold inline-block">ابدأ التحدي</span>
          </button>
        </div>
      </div>
    </div>
  );
}