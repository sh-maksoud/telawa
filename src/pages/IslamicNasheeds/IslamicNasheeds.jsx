import { useState } from "react";
import "./IslamicNasheeds.css";

const nasheeds = [
  { title: "طلع البدر علينا", src: "/nasheeds/tala_albadru.mp3" },
  { title: "يا إلهي", src: "/nasheeds/ya_ilahi.mp3" },
  { title: "يا طيبة", src: "/nasheeds/ya_tayba.mp3" },
  { title: "رمضان جانا", src: "/nasheeds/ramadan_jana.mp3" },
];

const IslamicNasheeds = () => {
  const [currentNasheed, setCurrentNasheed] = useState(null);

  const playNasheed = (nasheed) => {
    setCurrentNasheed(nasheed);
  };

  return (
    <div className="nasheed-container">
      <h2 className="nasheed-title">🎵 الأناشيد الإسلامية</h2>
      <ul className="nasheed-list">
        {nasheeds.map((nasheed, index) => (
          <li key={index} className="nasheed-item">
            <button onClick={() => playNasheed(nasheed)}>▶ {nasheed.title}</button>
          </li>
        ))}
      </ul>
      {currentNasheed && (
        <div className="nasheed-player">
          <h3>🔊 يتم تشغيل: {currentNasheed.title}</h3>
          <audio controls autoPlay>
            <source src={currentNasheed.src} type="audio/mp3" />
            متصفحك لا يدعم تشغيل الصوت.
          </audio>
        </div>
      )}
    </div>
  );
};

export default IslamicNasheeds;
