// import { createContext, useState, useRef, useEffect } from "react";

// export const RadioContext = createContext();

// export const RadioProvider = ({ children }) => {
//   const [activeStream, setActiveStream] = useState(null);
//   const audioRef = useRef(new Audio()); // إنشاء مشغل صوتي ثابت

//   // تحديث الصوت عند تغيير الـ stream
//   useEffect(() => {
//     if (activeStream) {
//       audioRef.current.src = activeStream;
//       audioRef.current.play();
//     } else {
//       audioRef.current.pause();
//       audioRef.current.src = "";
//     }
//   }, [activeStream]);

//   const handlePlayStream = (streamUrl) => {
//     if (activeStream === streamUrl) {
//       setActiveStream(null);
//     } else {
//       setActiveStream(streamUrl);
//     }
//   };

//   return (
//     <RadioContext.Provider value={{ activeStream, handlePlayStream }}>
//       {children}
//     </RadioContext.Provider>
//   );
// };




// import { createContext, useState, useEffect } from "react";

// export const RadioContext = createContext();

// export const RadioProvider = ({ children }) => {
//   const [activeStream, setActiveStream] = useState(localStorage.getItem("activeStream") || null);

//   useEffect(() => {
//     if (activeStream) {
//       localStorage.setItem("activeStream", activeStream); // حفظ البث الحالي في LocalStorage

//       const audioElement = document.getElementById("radio-audio");
//       if (audioElement) {
//         audioElement.pause();
//         audioElement.src = activeStream;
//         audioElement.load();
//         audioElement.play().catch(err => console.log("AutoPlay Blocked:", err));
//       }
//     }
//   }, [activeStream]);

//   const handlePlayStream = (streamUrl) => {
//     if (activeStream === streamUrl) {
//       setActiveStream(null);
//       localStorage.removeItem("activeStream"); // إزالة البث عند التوقف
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




import { createContext, useState, useEffect } from "react";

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
        audioElement.play().catch(err => console.log("AutoPlay Blocked:", err));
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
      <audio id="radio-audio" autoPlay controls style={{ display: "none" }}>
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
