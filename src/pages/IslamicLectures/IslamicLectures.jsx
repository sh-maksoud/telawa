import { useState } from "react";
import "./IslamicLectures.css";

const lectures = [
  {
    id: 1,
    title: "أهمية الصبر في الإسلام",
    speaker: "الشيخ محمد العريفي",
    url: "https://www.example.com/lecture1.mp3",
  },
  {
    id: 2,
    title: "فضل ذكر الله وأثره في حياة المسلم",
    speaker: "الشيخ صالح المغامسي",
    url: "https://www.example.com/lecture2.mp3",
  },
  {
    id: 3,
    title: "كيف نزيد من إيماننا؟",
    speaker: "الشيخ عبد الرحمن السديس",
    url: "https://www.example.com/lecture3.mp3",
  },
];

const IslamicLectures = () => {
  const [currentLecture, setCurrentLecture] = useState(null);

  return (
    <div className="lectures-container">
      <h1 className="islamic-lectures-title">🎙 دروس دينية</h1>
      <p className="subtitle">استمع إلى محاضرات قيمة تعزز إيمانك</p>
      <div className="lectures-list">
        {lectures.map((lecture) => (
          <div key={lecture.id} className="lecture-card" onClick={() => setCurrentLecture(lecture)}>
            <h3>{lecture.title}</h3>
            <p>{lecture.speaker}</p>
          </div>
        ))}
      </div>
      {currentLecture && (
        <div className="player-container">
          <h2>{currentLecture.title}</h2>
          <p>{currentLecture.speaker}</p>
          <audio controls autoPlay>
            <source src={currentLecture.url} type="audio/mpeg" />
            متصفحك لا يدعم تشغيل الصوت.
          </audio>
        </div>
      )}
    </div>
  );
};

export default IslamicLectures;