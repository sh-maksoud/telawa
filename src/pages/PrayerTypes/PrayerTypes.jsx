import { useState } from "react";
import "./PrayerTypes.css";

const prayers = [
  { 
    name: "صلاة السهو", 
    description: "صلاة يؤديها المسلم عند نسيان جزء من الصلاة أو الشك فيها.", 
    details: "إذا كان السهو بزيادة شيء في الصلاة، يتم السجود بعد السلام. وإذا كان بنقصان، يكون السجود قبل السلام."
  },
  { 
    name: "صلاة الجنازة", 
    description: "صلاة تُصلّى على الميت قبل دفنه بدون ركوع أو سجود.", 
    details: "تتكون من أربع تكبيرات: بعد الأولى تقرأ الفاتحة، بعد الثانية الصلاة على النبي، بعد الثالثة الدعاء للميت، بعد الرابعة الدعاء للمسلمين ثم التسليم." 
  },
  { 
    name: "صلاة التسابيح", 
    description: "صلاة مستحبة تكثر فيها التسبيحات وتُصلّى أربع ركعات.", 
    details: "في كل ركعة تُقال 75 تسبيحة موزعة بين تكبيرة الإحرام، الركوع، الرفع منه، السجود، الجلوس، والسجدة الثانية."
  },
  { 
    name: "صلاة الاستخارة", 
    description: "صلاة يؤديها المسلم لاستخارة الله في أمر معين.", 
    details: "ركعتان ثم الدعاء بدعاء الاستخارة بعد السلام، مع اليقين أن الله سيختار الأفضل."
  },
  { 
    name: "صلاة التراويح", 
    description: "صلاة قيام الليل في رمضان بعد صلاة العشاء.", 
    details: "تُصلّى ركعتين ركعتين مع تسليمة بين كل ركعتين، وتُختم بالوتر." 
  },
  { 
    name: "صلاة الحاجة", 
    description: "صلاة يؤديها المسلم لقضاء حاجة معينة من الله.", 
    details: "ركعتان ثم الدعاء بسؤال الله الحاجة المطلوبة بإلحاح." 
  }
];

const PrayerTypes = () => {
const [selectedPrayer, setSelectedPrayer] = useState(0);


  return (
    <div className="prayertypes-container">
    <h1 className="prayer-title">أنواع الصلوات</h1>
  
    <div className="prayertypes-main-content">
      {/* القائمة الجانبية */}
      <div className="prayertypes-sidebar">
        {prayers.map((prayer, index) => (
          <button 
            key={index} 
            className={`prayer-btn ${selectedPrayer === index ? "active" : ""}`}
            onClick={() => setSelectedPrayer(selectedPrayer === index ? null : index)}
          >
            {prayer.name}
          </button>
        ))}
      </div>
  
      {/* المحتوى */}
      <div className="prayertypes-content">
        {selectedPrayer !== null && (
          <div className="prayer-item active">
            <h3>{prayers[selectedPrayer].name}</h3>
            <p>{prayers[selectedPrayer].description}</p>
            <p className="prayer-details">{prayers[selectedPrayer].details}</p>
          </div>
        )}
      </div>
    </div>
  </div>

  );
};

export default PrayerTypes;
