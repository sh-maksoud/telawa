
import { Link } from "react-router-dom";
import ReminderMessages from "./ReminderMessages/ReminderMessages";
import "./Home.css";

const Home = () => {
  // قائمة الأحاديث مع الشرح
  const ahadith = [
    {
      text: "قال رسول الله ﷺ: (خيركم من تعلم القرآن وعلمه) – البخاري.",
      explanation: "يدل الحديث على فضل تعلم القرآن وتعليمه، وأن أفضل الناس هم الذين يهتمون بكتاب الله تلاوةً وفهمًا وتعليمًا."
    },
    {
      text: "قال رسول الله ﷺ: (اتق الله حيثما كنت) – الترمذي.",
      explanation: "يوجهنا الحديث إلى مراقبة الله في كل أفعالنا، سواء كنا بين الناس أو بمفردنا، فالتقوى لا ترتبط بمكان أو زمان."
    },
    {
      text: "قال رسول الله ﷺ: (المسلم من سلم المسلمون من لسانه ويده) – البخاري.",
      explanation: "يبين الحديث أن المسلم الحقيقي هو الذي لا يؤذي الآخرين، لا بالكلام الجارح ولا بالأفعال المؤذية."
    }
  ];

  // اختيار حديث اليوم بناءً على التاريخ
  const dailyHadith = ahadith[new Date().getDate() % ahadith.length];

  return (
    <div className="home-container">
      <h1>مرحبًا بك في 📖 تلاوة وذكر</h1>

       {/* رسائل التذكير المتغيرة */}
       <ReminderMessages />
      {/* حديث اليوم مع الشرح */}
      <div className="hadith-box">
        <h3>📜 حديث اليوم</h3>
        <p className="hadith-text">🕌 {dailyHadith.text}</p>
        <p className="hadith-explanation">✨ {dailyHadith.explanation}</p>
      </div>

     

      {/* الأزرار */}
      <div className="buttons-container">
        <Link to="/azkar" className="btn-custom">📜 الأذكار اليومية</Link>
        <Link to="/radio" className="btn-custom">🎙️ مشغل الراديو</Link>
        <Link to="/prayer-times" className="btn-custom">🕌 مواقيت الصلاة</Link>
        <Link to="/quran" className="btn-custom">📖 القرآن الكريم</Link>
        <Link to="/sebha" className="btn-custom">📿 السبحة الإلكترونية</Link>
        <Link to="/self-assessment" className="btn-custom">🎯حاسبوا أنفسكم</Link>
        <Link to="/hijri-calendar" className="btn-custom">📅 التقويم الهجري</Link>
        <Link to="/qibla-direction" className="btn-custom">🕋 اتجاه القبلة</Link>
        <Link to="/prophets-stories" className="btn-custom">📚 قصص الأنبياء والصحابة</Link>
        <Link to="/nearby-mosques" className="btn-custom">🕌 المساجد القريبة</Link>
        <Link to="/islamic-lectures" className="btn-custom">💡 دروس دينية</Link>
        <Link to="/supplications" className="btn-custom">🤲 أدعية من القرآن الكريم</Link>
        <Link to="/islamic-nasheeds" className="btn-custom">🎵 أناشيد إسلامية</Link>
        <Link to="/ruqya" className="btn-custom">🛡️ الرقية الشرعية</Link>
        <Link to="/booking" className="btn-custom">📌 حجز جلسة</Link>
      </div>
    </div>
  );
};

export default Home;
