
import { useContext } from "react";
import { RadioContext } from "../../context/RadioContext";
import "./RadioPlayer.css";

const RadioPlayer = () => {
  const { activeStream, handlePlayStream } = useContext(RadioContext);

  const streams = [
    { name: "بث مباشر الحرم المكي (صوت فقط)", url: "https://www.youtube.com/embed/tko4c06NJeA?autoplay=1" },
    { name: "بث مباشر الحرم النبوي (صوت فقط)", url: "https://www.youtube.com/embed/Kt7hKHlArl8?autoplay=1" },
    { name: "إذاعة القرآن الكريم السعودية", url: "https://stream.radiojar.com/4wqre23fytzuv" },
    { name: "إذاعة القرآن الكريم المصرية", url: "https://stream.radiojar.com/8s5u5tpdtwzuv" }
  ];

  return (
    <div className="radio-player">
      <h2 className="radio-title">البث المباشر</h2>

      {streams.map((stream, index) => (
        <div key={index} className="stream-item">
          <h3>{stream.name}</h3>
          <button onClick={() => handlePlayStream(stream.url)}>
            {activeStream === stream.url ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default RadioPlayer;
