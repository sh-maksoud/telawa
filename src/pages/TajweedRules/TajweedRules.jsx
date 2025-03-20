import  { useState } from "react";
import "./TajweedRules.css";

const tajweedData = [
  {
    title: "الإظهار",
    description: "هو نطق النون الساكنة أو التنوين نطقًا واضحًا بدون غنة عند أحد حروف الحلق (ء، هـ، ع، ح، غ، خ).",
    examples: ["من آمن", "ولا تنهر", "أنعمت", "من عمل", "في حياتكم", "عذابٌ غليظ", "سميعٌ خبير", "فسيحوا في الأرض", "فاكهةً وأبًا", "عليمٌ حكيم"],
  },
  {
    title: "الإدغام",
    description: "دمج النون الساكنة أو التنوين بالحرف التالي ليصبحان حرفًا واحدًا مشددًا.",
    examples: ["من نعمة", "من مال", "من ولي", "يومئذٍ ناعمة", "عليمٌ حكيم", "من لدنه", "من ربهم", "هدًى للمتقين", "غفورٌ رحيم", "رزقٌ لكم"],
  },
  {
    title: "الإقلاب",
    description: "تحويل النون الساكنة أو التنوين إلى ميم مخفاة بغنة عند حرف الباء (ب).",
    examples: ["من بعد", "أنبئهم", "سميعٌ بصير", "عليمٌ بذات", "ينبت لكم", "أنبأك", "يومئذٍ بعضهم", "كنتم به", "أنبئوني", "لنسفعًا بالناصية"],
  },
  {
    title: "الإخفاء",
    description: "إخفاء النون الساكنة أو التنوين عند التقائها بأحد الحروف الـ 15 (ص، ذ، ث، ك، ج، ش، ق، س، د، ط، ز، ف، ت، ض، ظ).",
    examples: ["من ثمرات", "ينقلب إليك البصر", "أن تصوموا", "أن كان", "من جاء", "من شاء", "من قبل", "أنزلنا", "من ظهير", "من فوقهم"],
  },
  {
    title: "القلقلة",
    description: "اضطراب المخرج عند النطق بالحروف الساكنة (ق، ط، ب، ج، د).",
    examples: ["وتبّ", "الحقّ", "إذ جاءهم", "لقد خلقنا", "والسماء ذات الحبك", "في عجل", "قطمير", "يطبع", "أخرجنا", "العقبة"],
  },
  {
    title: "المد المتصل",
    description: "عندما يأتي حرف المد متبوعًا بهمزة في نفس الكلمة، ويمد 4-6 حركات.",
    examples: ["السماء", "السوء", "الملائكة", "بريء", "جاء", "الدعاء", "شفاء", "السفهاء", "سيئت", "هؤلاء"],
  },
  {
    title: "المد المنفصل",
    description: "عندما يأتي حرف المد في آخر الكلمة ويليه همزة في بداية الكلمة التالية، ويمد 4-5 حركات.",
    examples: ["إنا أعطيناك", "قالوا آمنا", "وقالوا إنا", "توبوا إلى الله", "وفي أنفسكم", "بما أنزل", "لكنا هو", "فأنتم", "إنه هو", "لعلكم تتفكرون"],
  }
];

const TajweedRules = () => {
  const [selectedRule, setSelectedRule] = useState(tajweedData[0]);

  return (
    <div className="tajweed-container">
    <h1 className="title">أحكام التجويد</h1>

    <div className="main-content">
      {/* القائمة على اليمين */}
      <div className="sidebar">
        {tajweedData.map((rule, index) => (
          <button
            key={index}
            className={`rule-btn ${selectedRule.title === rule.title ? "active" : ""}`}
            onClick={() => setSelectedRule(rule)}
          >
            {rule.title}
          </button>
        ))}
      </div>

      {/* المحتوى على اليسار */}
      <div className="content">
        <h2>{selectedRule.title}</h2>
        <p>{selectedRule.description}</p>
        <h3>أمثلة:</h3>
        <ul>
          {selectedRule.examples.map((example, idx) => (
            <li key={idx}>{example}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);
};

export default TajweedRules;
