import { useState } from "react";
import "./WuduPrayer.css";

const wuduSteps = [
  { step: 1, title: "النية", description: "أنوي الوضوء بقلبك ولا تتلفظ بها." },
  { step: 2, title: "غسل اليدين", description: "غسل اليدين ثلاث مرات." },
  { step: 3, title: "المضمضة", description: "المضمضة ثلاث مرات بالماء." },
  { step: 4, title: "الاستنشاق", description: "استنشاق الماء في الأنف ثلاث مرات." },
  { step: 5, title: "غسل الوجه", description: "غسل الوجه بالكامل ثلاث مرات." },
  { step: 6, title: "غسل اليدين إلى المرفقين", description: "غسل اليد اليمنى ثم اليسرى ثلاث مرات حتى المرفقين." },
  { step: 7, title: "مسح الرأس", description: "مسح الرأس مرة واحدة من الأمام إلى الخلف." },
  { step: 8, title: "مسح الأذنين", description: "مسح الأذنين من الداخل والخارج." },
  { step: 9, title: "غسل القدمين", description: "غسل القدم اليمنى ثم اليسرى ثلاث مرات حتى الكعبين." },
];

const prayerSteps = [
  { step: 1, title: "النية", description: "استحضار النية للصلاة." },
  { step: 2, title: "تكبيرة الإحرام", description: "قول 'الله أكبر' ورفع اليدين." },
  { step: 3, title: "قراءة الفاتحة", description: "قراءة سورة الفاتحة في كل ركعة." },
  { step: 4, title: "الركوع", description: "الانحناء مع قول 'سبحان ربي العظيم' ثلاث مرات." },
  { step: 5, title: "القيام من الركوع", description: "الاعتدال من الركوع وقول 'سمع الله لمن حمده'." },
  { step: 6, title: "السجود", description: "السجود مع قول 'سبحان ربي الأعلى' ثلاث مرات." },
  { step: 7, title: "الجلوس بين السجدتين", description: "الجلوس وقول 'رب اغفر لي'." },
  { step: 8, title: "التشهد", description: "قول التشهد والصلاة على النبي." },
  { step: 9, title: "التسليم", description: "السلام على اليمين واليسار لإنهاء الصلاة." },
];

function WuduPrayer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isWudu, setIsWudu] = useState(true); // true للوضوء، false للصلاة

  const steps = isWudu ? wuduSteps : prayerSteps;

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="wudu-prayer-container">
      <h1 className="wudu-prayer-title">{`تعليم الوضوء و تعليم الصلاة`}</h1>
      <h2>{isWudu ? "تعليم الوضوء" : "تعليم الصلاة"}</h2>
      <div className="step-box">
        <h2>{steps[currentStep].title}</h2>
        <p>{steps[currentStep].description}</p>
      </div>

      <div className="buttons">
        <button onClick={prevStep} disabled={currentStep === 0}>⬅️ السابق</button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1}>التالي ➡️</button>
      </div>

      <button className="toggle-btn" onClick={() => { setIsWudu(!isWudu); setCurrentStep(0); }}>
        {isWudu ? "📿 تعليم الصلاة" : "🚿 تعليم الوضوء"}
      </button>
    </div>
  );
}

export default WuduPrayer;
