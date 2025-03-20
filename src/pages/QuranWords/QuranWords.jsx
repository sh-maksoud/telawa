import { useState } from "react";
import "./QuranWords.css";

const wordsData = [
  { word: "الصَّمَدُ", meaning: "السيد الذي لا يحتاج إلى أحد وكل شيء يحتاج إليه", verses: ["الإخلاص: 2"] },
  { word: "كَلالَةٌ", meaning: "من مات وليس له والد ولا ولد", verses: ["النساء: 12"] },
  { word: "يَسْتَفِزُّهُم", meaning: "يُخْرِجُهُم بخداع أو قوة", verses: ["الإسراء: 76"] },
  { word: "المَوْقُوذَةُ", meaning: "الحيوان الذي ضُرب حتى مات", verses: ["المائدة: 3"] },
  { word: "الْحُبُكُ", meaning: "الطرائق المحكمة أو تموجات السحب", verses: ["الذاريات: 7"] },
  { word: "الْوَدْقُ", meaning: "المطر الذي ينزل من السحب", verses: ["النور: 43"] },
  { word: "الْأَوَّاهُ", meaning: "كثير التضرع والدعاء", verses: ["هود: 75"] },
  { word: "يَزِفُّونَ", meaning: "يسرعون في السير", verses: ["الصافات: 94"] },
  { word: "أَصْدَافُهَا", meaning: "أبوابها", verses: ["سبأ: 33"] },
  { word: "تَلَهَّى", meaning: "انشغل وأعرض", verses: ["عبس: 10"] },
  { word: "بَسِقَاتٍ", meaning: "طويلات مرتفعات", verses: ["ق: 10"] },
  { word: "سُرُرٍ مَوْضُونَةٍ", meaning: "منسوجة بحبك متينة", verses: ["الواقعة: 15"] },
  { word: "الْمِهَادَ", meaning: "المكان الممهد المريح", verses: ["النبأ: 6"] },
  { word: "الْغَاوُونَ", meaning: "الضالون عن الحق", verses: ["الشعراء: 94"] },
  { word: "سَلْسَبِيلًا", meaning: "ماء عذب سهل المساغ", verses: ["الإنسان: 18"] },
  { word: "هُزُوًا", meaning: "سخرية واستهزاء", verses: ["البقرة: 67"] },
  { word: "حَصَبُ", meaning: "وقود", verses: ["الأنبياء: 98"] },
  { word: "دُحُورًا", meaning: "إبعادًا وطردًا", verses: ["الصافات: 9"] },
  { word: "كِفَاتًا", meaning: "مستقرين أحياء وأمواتًا", verses: ["المرسلات: 25-26"] },
  { word: "النَّاصِيَةِ", meaning: "مقدمة الرأس", verses: ["العلق: 15"] },
  { word: "أُكْنَةٌ", meaning: "غطاء على القلب", verses: ["الأنعام: 25"] },
    { word: "إِرَمَ", meaning: "اسم لقبيلة عاد", verses: ["الفجر: 7"] },
    { word: "بَارِقَةٌ", meaning: "لمعان", verses: ["الزمر: 68"] },
    { word: "بَأْسَاءُ", meaning: "الشدة في الحرب", verses: ["البقرة: 177"] },
    { word: "تَبَّ", meaning: "خسر وهلك", verses: ["المسد: 1"] },
    { word: "جَفَاءً", meaning: "يبس وزال", verses: ["الرعد: 17"] },
    { word: "حَصِيدًا", meaning: "هلاك وزوال", verses: ["يونس: 24"] },
    { word: "دُحُورًا", meaning: "إبعادًا وطردًا", verses: ["الصافات: 9"] },
    { word: "ذُكْرًا", meaning: "موعظة وتذكير", verses: ["الأنبياء: 50"] },
    { word: "رُجُومًا", meaning: "عقوبة ورجمًا بالحجارة", verses: ["الملك: 5"] },
    { word: "زُبُرًا", meaning: "كتبًا منزلة", verses: ["المؤمنون: 53"] },
    { word: "شَاكِلَتِهِ", meaning: "طريقته وسجيته", verses: ["الإسراء: 84"] },
    { word: "صَعِيدًا", meaning: "ترابًا مستويًا", verses: ["الكهف: 40"] },
    { word: "ضِيزَى", meaning: "جائرة وغير عادلة", verses: ["النجم: 22"] },
    { word: "طَاغُوتًا", meaning: "كل ما يُعبد من دون الله", verses: ["البقرة: 256"] },
    { word: "عَسْعَسَ", meaning: "أقبل أو أدبر", verses: ["التكوير: 17"] },
    { word: "غَائِطًا", meaning: "مكان قضاء الحاجة", verses: ["النساء: 43"] },
    { word: "فَاقِرَةٌ", meaning: "مصيبة عظيمة", verses: ["القيامة: 25"] },
    { word: "قِطْمِيرٍ", meaning: "قشرة رقيقة على نواة التمر", verses: ["فاطر: 13"] },
    { word: "كِفَاتًا", meaning: "مستقرين أحياء وأمواتًا", verses: ["المرسلات: 25-26"] },
    { word: "لُبَدًا", meaning: "كثيرًا مجتمعًا", verses: ["الجن: 19"] },
    { word: "مَحِيصًا", meaning: "مهربًا أو ملجأ", verses: ["النساء: 121"] },
    { word: "نَاصِيَةٍ", meaning: "مقدمة الرأس", verses: ["العلق: 15"] },
    { word: "وَجْلًا", meaning: "خوفًا وخشيةً", verses: ["المؤمنون: 60"] },
    { word: "يُوزَعُونَ", meaning: "يُحْبَسُون ويُوقفون", verses: ["النمل: 17"] },
];
const QuranWords = () => {
    const [selectedWord, setSelectedWord] = useState(wordsData[0]);
  
    const shareWord = () => {
      const shareText = `📖 الكلمة: ${selectedWord.word}\n🔍 المعنى: ${selectedWord.meaning}\n📜 وردت في الآيات: ${selectedWord.verses.join(", ")}`;
      if (navigator.share) {
        navigator.share({
          title: "معاني كلمات القرآن",
          text: shareText,
          url: window.location.href
        });
      } else {
        alert("ميزة المشاركة غير مدعومة في هذا المتصفح.");
      }
    };
  
    return (
      <div className="quran-words-container">
        <h1 className="title">📖 معاني الكلمات الصعبة في القرآن</h1>
        <div className="main-content">
        <div className="sidebar">
          {wordsData.map((wordItem, index) => (
            <button
              key={index}
              className={`word-btn ${selectedWord.word === wordItem.word ? "active" : ""}`}
              onClick={() => setSelectedWord(wordItem)}
            >
              {wordItem.word}
            </button>
          ))}
        </div>
  
        <div className="content">
          <h2>🔍 {selectedWord.word}</h2>
          <p className="meaning"><strong>المعنى:</strong> {selectedWord.meaning}</p>
          <h3>📜 الآيات التي وردت فيها:</h3>
          <ul>
            {selectedWord.verses.map((ayah, idx) => (
              <li key={idx}>{ayah}</li>
            ))}
          </ul>
  
          <button className="share-btn" onClick={shareWord}>📤 مشاركة</button>
        </div>
      </div>
      </div>
    );
  };
  
  export default QuranWords;