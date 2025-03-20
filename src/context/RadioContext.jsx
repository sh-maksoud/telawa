
// import { createContext, useState, useEffect } from "react";

// export const RadioContext = createContext();

// export const RadioProvider = ({ children }) => {
//   const [activeStream, setActiveStream] = useState(localStorage.getItem("activeStream") || null);

//   useEffect(() => {
//     const audioElement = document.getElementById("radio-audio");

//     if (activeStream) {
//       localStorage.setItem("activeStream", activeStream);

//       if (audioElement) {
//         audioElement.pause();
//         audioElement.src = activeStream;
//         audioElement.load();
//         audioElement.play().catch(err => console.log("AutoPlay Blocked:", err));
//       }
//     } else {
//       // إيقاف الصوت وتفريغ المصدر عند عدم وجود بث نشط
//       if (audioElement) {
//         audioElement.pause();
//         audioElement.src = "";
//       }
//     }
//   }, [activeStream]);

//   const handlePlayStream = (streamUrl) => {
//     const audioElement = document.getElementById("radio-audio");

//     if (activeStream === streamUrl) {
//       setActiveStream(null);
//       localStorage.removeItem("activeStream");

//       if (audioElement) {
//         audioElement.pause();
//         audioElement.src = ""; // تفريغ المصدر لضمان الإيقاف الكامل
//       }
//     } else {
//       setActiveStream(streamUrl);
//     }
//   };

//   return (
//     <RadioContext.Provider value={{ activeStream, handlePlayStream }}>
//       {children}
//       <audio id="radio-audio" autoPlay controls style={{ display: "none" }}>
//         {activeStream && !activeStream.includes("youtube.com") && (
//           <source src={activeStream} type="audio/mpeg" />
//         )}
//       </audio>
//       {activeStream && activeStream.includes("youtube.com") && (
//         <iframe
//           key={activeStream}
//           src={activeStream}
//           title="بث مباشر"
//           frameBorder="0"
//           allow="autoplay; encrypted-media"
//           allowFullScreen
//           style={{ width: "0", height: "0", border: "none" }}
//         ></iframe>
//       )}
//     </RadioContext.Provider>
//   );
// };





// import { createContext, useState, useEffect } from "react";
// import PropTypes from 'prop-types'; // Import PropTypes

// export const RadioContext = createContext();

// export const RadioProvider = ({ children }) => {
//   const [activeStream, setActiveStream] = useState(localStorage.getItem("activeStream") || null);

//   useEffect(() => {
//     const audioElement = document.getElementById("radio-audio");

//     if (activeStream) {
//       localStorage.setItem("activeStream", activeStream);

//       if (audioElement) {
//         audioElement.pause();
//         audioElement.src = activeStream;
//         audioElement.load();
//         audioElement.play().catch(err => console.log("AutoPlay Blocked:", err));
//       }
//     } else {
//       // إيقاف الصوت وتفريغ المصدر عند عدم وجود بث نشط
//       if (audioElement) {
//         audioElement.pause();
//         audioElement.src = "";
//       }
//     }
//   }, [activeStream]);

//   const handlePlayStream = (streamUrl) => {
//     const audioElement = document.getElementById("radio-audio");

//     if (activeStream === streamUrl) {
//       setActiveStream(null);
//       localStorage.removeItem("activeStream");

//       if (audioElement) {
//         audioElement.pause();
//         audioElement.src = ""; // تفريغ المصدر لضمان الإيقاف الكامل
//       }
//     } else {
//       setActiveStream(streamUrl);
//     }
//   };

//   return (
//     <RadioContext.Provider value={{ activeStream, handlePlayStream }}>
//       {children}
//       <audio id="radio-audio" autoPlay controls style={{ display: "none" }}>
//         {activeStream && !activeStream.includes("youtube.com") && (
//           <source src={activeStream} type="audio/mpeg" />
//         )}
//       </audio>
//       {activeStream && activeStream.includes("youtube.com") && (
//         <iframe
//           key={activeStream}
//           src={activeStream}
//           title="بث مباشر"
//           frameBorder="0"
//           allow="autoplay; encrypted-media"
//           allowFullScreen
//           style={{ width: "0", height: "0", border: "none" }}
//         ></iframe>
//       )}
//     </RadioContext.Provider>
//   );
// };

// // Add PropTypes validation
// RadioProvider.propTypes = {
//   children: PropTypes.node.isRequired,
// };





import { createContext, useState, useEffect } from "react";
import PropTypes from 'prop-types';

export const RadioContext = createContext();

export const RadioProvider = ({ children }) => {
  const [activeStream, setActiveStream] = useState(localStorage.getItem("activeStream") || null);

  useEffect(() => {
    const audioElement = document.getElementById("radio-audio");

    if (activeStream) {
      localStorage.setItem("activeStream", activeStream);

      if (audioElement) {
        audioElement.pause();
        audioElement.src = activeStream;
        audioElement.load();

        // محاولة التشغيل بعد تفاعل المستخدم
        const playAudio = async () => {
          try {
            await audioElement.play();
          } catch (err) {
            console.log("AutoPlay Blocked:", err);
            // إظهار زر تشغيل يدوي إذا فشل التشغيل التلقائي
            alert("الرجاء النقر على زر التشغيل لتشغيل البث.");
          }
        };

        playAudio();
      }
    } else {
      // إيقاف الصوت وتفريغ المصدر عند عدم وجود بث نشط
      if (audioElement) {
        audioElement.pause();
        audioElement.src = "";
      }
    }
  }, [activeStream]);

  const handlePlayStream = (streamUrl) => {
    const audioElement = document.getElementById("radio-audio");

    if (activeStream === streamUrl) {
      setActiveStream(null);
      localStorage.removeItem("activeStream");

      if (audioElement) {
        audioElement.pause();
        audioElement.src = ""; // تفريغ المصدر لضمان الإيقاف الكامل
      }
    } else {
      setActiveStream(streamUrl);
    }
  };

  return (
    <RadioContext.Provider value={{ activeStream, handlePlayStream }}>
      {children}
      <audio id="radio-audio" controls style={{ display: "none" }}>
        {activeStream && !activeStream.includes("youtube.com") && (
          <source src={activeStream} type="audio/mpeg" />
        )}
      </audio>
      {activeStream && activeStream.includes("youtube.com") && (
        <iframe
          key={activeStream}
          src={activeStream}
          title="بث مباشر"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{ width: "0", height: "0", border: "none" }}
        ></iframe>
      )}
    </RadioContext.Provider>
  );
};

RadioProvider.propTypes = {
  children: PropTypes.node.isRequired,
};