import { useState } from "react";
import "./Ruqya.css";

const ruqyaList = [
  { title: "الرقية الشرعية للشفاء", src: "/ruqya/ruqya1.mp3" },
  { title: "الرقية الشرعية من العين والحسد", src: "/ruqya/ruqya2.mp3" },
  { title: "الرقية الشرعية كاملة", src: "/ruqya/ruqya3.mp3" },
];

const Ruqya = () => {
  const [currentAudio, setCurrentAudio] = useState(null);

  const playAudio = (src) => {
    if (currentAudio) {
      currentAudio.pause();
    }
    const audio = new Audio(src);
    audio.play();
    setCurrentAudio(audio);
  };

  return (
    <div className="ruqya-container">
      <h2 className="ruqya-title">📖 الرقية الشرعية</h2>
      <ul className="ruqya-list">
        {ruqyaList.map((item, index) => (
          <li key={index} className="ruqya-item">
            <button onClick={() => playAudio(item.src)}>▶️ {item.title}</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Ruqya;
