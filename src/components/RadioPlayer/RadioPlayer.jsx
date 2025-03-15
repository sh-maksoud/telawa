
// import { useState } from 'react';

// const RadioPlayer = () => {
//   const makkahAudioUrl = "https://www.youtube.com/embed/tko4c06NJeA?autoplay=1";
//   const madinahAudioUrl = "https://www.youtube.com/embed/Kt7hKHlArl8?autoplay=1";
//   const saudiQuranRadioUrl = "https://stream.radiojar.com/4wqre23fytzuv";
//   const egyptQuranRadioUrl = "https://stream.radiojar.com/8s5u5tpdtwzuv";

//   const [activeStream, setActiveStream] = useState(null);

//   const handlePlayStream = (streamUrl) => {
//     setActiveStream(prev => prev === streamUrl ? null : streamUrl);
//   };

//   return (
//     <div className="radio-player">
//       <h2>البث المباشر</h2>

//       <div className="stream-item">
//         <h3>بث مباشر الحرم المكي (صوت فقط)</h3>
//         <button onClick={() => handlePlayStream(makkahAudioUrl)}>
//           {activeStream === makkahAudioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>بث مباشر الحرم النبوي (صوت فقط)</h3>
//         <button onClick={() => handlePlayStream(madinahAudioUrl)}>
//           {activeStream === madinahAudioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>إذاعة القرآن الكريم السعودية</h3>
//         <button onClick={() => handlePlayStream(saudiQuranRadioUrl)}>
//           {activeStream === saudiQuranRadioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>إذاعة القرآن الكريم المصرية</h3>
//         <button onClick={() => handlePlayStream(egyptQuranRadioUrl)}>
//           {activeStream === egyptQuranRadioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       {activeStream && (
//         activeStream.includes("youtube.com") ? (
//           <iframe
//             key={activeStream}
//             width="1"
//             height="1"
//             src={activeStream}
//             title="بث مباشر"
//             frameBorder="0"
//             allow="autoplay; encrypted-media"
//             allowFullScreen
//           ></iframe>
//         ) : (
//           <audio key={activeStream} autoPlay controls style={{ display: 'none' }}>
//             <source src={activeStream} type="audio/mpeg" />
//           </audio>
//         )
//       )}
//     </div>
//   );
// };

// export default RadioPlayer;





// import { useState } from 'react';
// import './RadioPlayer.css'; 

// const RadioPlayer = () => {
//   const makkahAudioUrl = "https://www.youtube.com/embed/tko4c06NJeA?autoplay=1";
//   const madinahAudioUrl = "https://www.youtube.com/embed/Kt7hKHlArl8?autoplay=1";
//   const saudiQuranRadioUrl = "https://stream.radiojar.com/4wqre23fytzuv";
//   const egyptQuranRadioUrl = "https://stream.radiojar.com/8s5u5tpdtwzuv";

//   const [activeStream, setActiveStream] = useState(null);

//   const handlePlayStream = (streamUrl) => {
//     setActiveStream(prev => prev === streamUrl ? null : streamUrl);
//   };

//   return (
//     <div className="radio-player">
//       <h2>البث المباشر</h2>

//       <div className="stream-item">
//         <h3>بث مباشر الحرم المكي (صوت فقط)</h3>
//         <button onClick={() => handlePlayStream(makkahAudioUrl)}>
//           {activeStream === makkahAudioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>بث مباشر الحرم النبوي (صوت فقط)</h3>
//         <button onClick={() => handlePlayStream(madinahAudioUrl)}>
//           {activeStream === madinahAudioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>إذاعة القرآن الكريم السعودية</h3>
//         <button onClick={() => handlePlayStream(saudiQuranRadioUrl)}>
//           {activeStream === saudiQuranRadioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>إذاعة القرآن الكريم المصرية</h3>
//         <button onClick={() => handlePlayStream(egyptQuranRadioUrl)}>
//           {activeStream === egyptQuranRadioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       {activeStream && (
//         activeStream.includes("youtube.com") ? (
//           <iframe
//             key={activeStream}
//             src={activeStream}
//             title="بث مباشر"
//             frameBorder="0"
//             allow="autoplay; encrypted-media"
//             allowFullScreen
//           ></iframe>
//         ) : (
//           <audio key={activeStream} autoPlay controls>
//             <source src={activeStream} type="audio/mpeg" />
//           </audio>
//         )
//       )}
//     </div>
//   );
// };

// export default RadioPlayer;





// import { useState } from 'react';
// import './RadioPlayer.css';

// const RadioPlayer = () => {
//   const makkahAudioUrl = "https://www.youtube.com/embed/tko4c06NJeA?autoplay=1";
//   const madinahAudioUrl = "https://www.youtube.com/embed/Kt7hKHlArl8?autoplay=1";
//   const saudiQuranRadioUrl = "https://stream.radiojar.com/4wqre23fytzuv";
//   const egyptQuranRadioUrl = "https://stream.radiojar.com/8s5u5tpdtwzuv";

//   const [activeStream, setActiveStream] = useState(null);

//   const handlePlayStream = (streamUrl) => {
//     setActiveStream(prev => prev === streamUrl ? null : streamUrl);
//   };

//   return (
//     <div className="radio-player">
//       <h2>البث المباشر</h2>

//       <div className="stream-item">
//         <h3>بث مباشر الحرم المكي (صوت فقط)</h3>
//         <button onClick={() => handlePlayStream(makkahAudioUrl)}>
//           {activeStream === makkahAudioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>بث مباشر الحرم النبوي (صوت فقط)</h3>
//         <button onClick={() => handlePlayStream(madinahAudioUrl)}>
//           {activeStream === madinahAudioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>إذاعة القرآن الكريم السعودية</h3>
//         <button onClick={() => handlePlayStream(saudiQuranRadioUrl)}>
//           {activeStream === saudiQuranRadioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       <div className="stream-item">
//         <h3>إذاعة القرآن الكريم المصرية</h3>
//         <button onClick={() => handlePlayStream(egyptQuranRadioUrl)}>
//           {activeStream === egyptQuranRadioUrl ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//         </button>
//       </div>

//       {activeStream && (
//         activeStream.includes("youtube.com") ? (
//           <iframe
//             key={activeStream}
//             src={activeStream}
//             title="بث مباشر"
//             frameBorder="0"
//             allow="autoplay; encrypted-media"
//             allowFullScreen
//             style={{ width: '0', height: '0', border: 'none' }} // عرض وارتفاع 0 لجعل الفيديو غير مرئي
//           ></iframe>
//         ) : (
//           <audio key={activeStream} autoPlay controls>
//             <source src={activeStream} type="audio/mpeg" />
//           </audio>
//         )
//       )}
//     </div>
//   );
// };

// export default RadioPlayer;






// import { useContext } from "react";
// import { RadioContext } from "../../context/RadioContext";
// import "./RadioPlayer.css";

// const RadioPlayer = () => {
//   const { activeStream, handlePlayStream } = useContext(RadioContext);

//   const streams = [
//     { name: "بث مباشر الحرم المكي (صوت فقط)", url: "https://www.youtube.com/embed/tko4c06NJeA?autoplay=1" },
//     { name: "بث مباشر الحرم النبوي (صوت فقط)", url: "https://www.youtube.com/embed/Kt7hKHlArl8?autoplay=1" },
//     { name: "إذاعة القرآن الكريم السعودية", url: "https://stream.radiojar.com/4wqre23fytzuv" },
//     { name: "إذاعة القرآن الكريم المصرية", url: "https://stream.radiojar.com/8s5u5tpdtwzuv" }
//   ];

//   return (
//     <div className="radio-player">
//       <h2>البث المباشر</h2>

//       {streams.map((stream, index) => (
//         <div key={index} className="stream-item">
//           <h3>{stream.name}</h3>
//           <button onClick={() => handlePlayStream(stream.url)}>
//             {activeStream === stream.url ? "🔴 إيقاف البث" : "▶ تشغيل البث"}
//           </button>
//         </div>
//       ))}

//       {activeStream && (
//         activeStream.includes("youtube.com") ? (
//           <iframe
//             key={activeStream} // إعادة تحميل الإطار عند تغيير الرابط
//             src={activeStream}
//             title="بث مباشر"
//             frameBorder="0"
//             allow="autoplay; encrypted-media"
//             allowFullScreen
//             style={{ width: '0', height: '0', border: 'none' }} // إخفاء الفيديو مع استمرار الصوت
//           ></iframe>
//         ) : (
//           <audio key={activeStream} autoPlay controls>
//             <source src={activeStream} type="audio/mpeg" />
//           </audio>
//         )
//       )}
//     </div>
//   );
// };

// export default RadioPlayer;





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
      <h2>البث المباشر</h2>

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
