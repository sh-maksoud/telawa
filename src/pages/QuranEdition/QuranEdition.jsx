// import { useEffect, useState } from "react";
// import { db } from "../../firebaseConfig";
// import { collection, getDocs } from "firebase/firestore";

// function QuranEdition() {
//   const [quran, setQuran] = useState([]);

//   useEffect(() => {
//     const fetchQuran = async () => {
//       const querySnapshot = await getDocs(collection(db, "quran"));
//       const data = querySnapshot.docs.map((doc) => doc.data());
//       setQuran(data);
//     };

//     fetchQuran();
//   }, []);

//   return (
//     <div>
//       <h1>📖 المصحف الإلكتروني</h1>
//       <ul>
//         {quran.map((ayah, index) => (
//           <li key={index}>
//             {ayah.text} ({ayah.sura}:{ayah.ayah})
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default QuranEdition;



// import { useEffect, useState } from "react";
// import { db } from "../../firebaseConfig";
// import { collection, getDocs } from "firebase/firestore";

// function QuranEdition() {
//   const [quran, setQuran] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchQuran = async () => {
//       try {
//         console.log("🚀 بدء تحميل البيانات...");
//         const quranCollection = collection(db, "quran");
//         const querySnapshot = await getDocs(quranCollection);

//         if (querySnapshot.empty) {
//           console.warn("⚠️ لا توجد بيانات في Firestore.");
//           setError("⚠️ لا توجد بيانات في Firestore.");
//           setLoading(false);
//           return;
//         }

//         const data = querySnapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));

//         console.log("📌 البيانات المسترجعة:", data);

//         setQuran(data);
//       } catch (err) {
//         console.error("❌ خطأ أثناء جلب البيانات:", err);
//         setError(`❌ حدث خطأ: ${err.message}`);
//       }
//       setLoading(false);
//     };

//     fetchQuran();
//   }, []);

//   return (
//     <div>
//       <h1>📖 المصحف الإلكتروني</h1>
//       {loading && <p>⏳ جاري تحميل البيانات...</p>}
//       {error ? (
//         <p style={{ color: "red" }}>{error}</p>
//       ) : (
//         <>
//           <p>✅ عدد الآيات المحملة: {quran.length}</p>
//           <ul>
//             {quran.map((ayah) => (
//               <li key={ayah.id}>
//                 {ayah.text} ({ayah.sura}:{ayah.ayah})
//               </li>
//             ))}
//           </ul>
//         </>
//       )}
//     </div>
//   );
// }

// export default QuranEdition;




// import { useEffect, useState } from "react";
// import { db } from "../../firebaseConfig";
// import { collection, getDocs } from "firebase/firestore";

// function QuranEdition() {
//   const [quran, setQuran] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchQuran = async () => {
//       try {
//         const querySnapshot = await getDocs(collection(db, "quran"));
//         const data = querySnapshot.docs.map((doc) => doc.data());
//         setQuran(data);
//       } catch (error) {
//         console.error("❌ خطأ في تحميل البيانات: ", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchQuran();
//   }, []);

//   return (
//     <div style={{ backgroundColor: "#f4f4f4", color: "#333", minHeight: "100vh", padding: "20px" }}>
//       <h1 style={{ textAlign: "center", color: "#007bff" }}>📖 المصحف الإلكتروني</h1>
//       {loading ? (
//         <p style={{ textAlign: "center" }}>⏳ جاري تحميل البيانات...</p>
//       ) : (
//         <>
//           <p style={{ textAlign: "center", fontWeight: "bold" }}>✅ عدد الآيات المحملة: {quran.length}</p>
//           <ul style={{ listStyleType: "none", padding: 0 }}>
//             {quran.map((ayah, index) => (
//               <li key={index} style={{ backgroundColor: "#fff", padding: "10px", margin: "5px 0", borderRadius: "5px", boxShadow: "0 0 5px rgba(0, 0, 0, 0.1)" }}>
//                 <span style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>{ayah.text}</span>
//                 <span style={{ color: "#007bff", fontWeight: "bold" }}> ({ayah.sura}:{ayah.ayah})</span>
//               </li>
//             ))}
//           </ul>
//         </>
//       )}
//     </div>
//   );
// }

// export default QuranEdition;








// import { useEffect, useState } from "react";
// import { db } from "../../firebaseConfig";
// import { collection, getDocs } from "firebase/firestore";

// function QuranEdition() {
//   const [quran, setQuran] = useState([]);
//   const [lastRead, setLastRead] = useState(null);
//   const [darkMode, setDarkMode] = useState(false);

//   useEffect(() => {
//     const fetchQuran = async () => {
//       const querySnapshot = await getDocs(collection(db, "quran"));
//       const data = querySnapshot.docs.map((doc) => doc.data());
//       setQuran(data);
//     };

//     fetchQuran();
//     const savedLastRead = localStorage.getItem("lastRead");
//     if (savedLastRead) setLastRead(JSON.parse(savedLastRead));
//   }, []);

//   const handleSaveLastRead = (ayah) => {
//     setLastRead(ayah);
//     localStorage.setItem("lastRead", JSON.stringify(ayah));
//   };

//   return (
//     <div className={darkMode ? "dark-mode" : "light-mode"}>
//       <button onClick={() => setDarkMode(!darkMode)}>
//         {darkMode ? "☀️ وضع النهار" : "🌙 وضع الليل"}
//       </button>
//       <h1>📖 المصحف الإلكتروني</h1>
//       {lastRead && (
//         <p>🏷️ آخر موضع قراءة: {lastRead.text} ({lastRead.sura}:{lastRead.ayah})</p>
//       )}
//       <p>✅ عدد الآيات المحملة: {quran.length}</p>
//       <ul>
//         {quran.map((ayah, index) => (
//           <li key={index}>
//             {ayah.text} ({ayah.sura}:{ayah.ayah})
//             <button onClick={() => handleSaveLastRead(ayah)}>📌 حفظ</button>
//             <button onClick={() => alert("تشغيل التلاوة: " + ayah.text)}>🔊 تشغيل</button>
//             <button onClick={() => navigator.clipboard.writeText(ayah.text)}>🔗 مشاركة</button>
//           </li>
//         ))}
//       </ul>
//       <style>
//         {`
//           body { font-family: Arial, sans-serif; }
//           .dark-mode { background-color: #121212; color: white; }
//           .light-mode { background-color: white; color: black; }
//           button { margin: 5px; padding: 8px; cursor: pointer; }
//           ul { list-style-type: none; }
//         `}
//       </style>
//     </div>
//   );
// }

// export default QuranEdition;





// import { useEffect, useState } from "react";
// import { db } from "../../firebaseConfig";
// import { collection, getDocs } from "firebase/firestore";

// function QuranEdition() {
//   const [quran, setQuran] = useState([]);
//   const [playingAyah, setPlayingAyah] = useState(null);
//   const [savedAyahs, setSavedAyahs] = useState(
//     JSON.parse(localStorage.getItem("savedAyahs")) || []
//   );

//   useEffect(() => {
//     const fetchQuran = async () => {
//       const querySnapshot = await getDocs(collection(db, "quran"));
//       const data = querySnapshot.docs.map((doc) => doc.data());
//       setQuran(data);
//     };
//     fetchQuran();
//   }, []);

//   const togglePlay = (ayah) => {
//     if (playingAyah === ayah) {
//       setPlayingAyah(null);
//     } else {
//       setPlayingAyah(ayah);
//     }
//   };

//   const toggleSave = (ayah) => {
//     let updatedSavedAyahs;
//     if (savedAyahs.includes(ayah)) {
//       updatedSavedAyahs = savedAyahs.filter((item) => item !== ayah);
//     } else {
//       updatedSavedAyahs = [...savedAyahs, ayah];
//     }
//     setSavedAyahs(updatedSavedAyahs);
//     localStorage.setItem("savedAyahs", JSON.stringify(updatedSavedAyahs));
//   };

//   return (
//     <div>
//       <h1>📖 المصحف الإلكتروني</h1>
//       <h3>🏷️ آخر موضع قراءة: {quran.length > 0 ? `${quran[0].text} (${quran[0].sura}:${quran[0].ayah})` : "لا يوجد"}</h3>
//       <h3>✅ عدد الآيات المحملة: {quran.length}</h3>
//       <button onClick={() => alert(JSON.stringify(savedAyahs, null, 2))}>📜 عرض المحفوظات</button>
//       <ul>
//         {quran.map((ayah, index) => (
//           <li key={index}>
//             {ayah.text} ({ayah.sura}:{ayah.ayah})
//             {playingAyah === ayah ? (
//               <button onClick={() => togglePlay(ayah)}>⏹️ إيقاف</button>
//             ) : (
//               <button onClick={() => togglePlay(ayah)}>🔊 تشغيل</button>
//             )}
//             <button onClick={() => toggleSave(ayah)}>
//               {savedAyahs.includes(ayah) ? "📌 محفوظ" : "📌 حفظ"}
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default QuranEdition;






// import { useEffect, useState, useRef } from "react";
// import "./QuranEdition.css";

// function QuranEdition() {
//   const [quran, setQuran] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [playingAyah, setPlayingAyah] = useState(null);
//   const [savedAyahs, setSavedAyahs] = useState([]);
//   const [darkMode, setDarkMode] = useState(false);
//   const [selectedAyah, setSelectedAyah] = useState(null);
//   const [tafseer, setTafseer] = useState("");
//   const audioRef = useRef(null);
//   const savedRef = useRef(null);

//   useEffect(() => {
//     const fetchQuran = async () => {
//       try {
//         const response = await fetch("https://api.alquran.cloud/v1/quran/quran-uthmani");
//         const data = await response.json();
//         setQuran(data.data.surahs.flatMap(surah => surah.ayahs));
//         setLoading(false);
//       } catch (error) {
//         console.error("❌ خطأ أثناء جلب البيانات:", error);
//         setLoading(false);
//       }
//     };

//     fetchQuran();
//   }, []);

//   const playAyah = (ayah) => {
//     if (playingAyah === ayah) {
//       setPlayingAyah(null);
//       if (audioRef.current) {
//         audioRef.current.pause();
//       }
//     } else {
//       setPlayingAyah(ayah);
//       const audioUrl = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.number}.mp3`;
//       if (audioRef.current) {
//         audioRef.current.src = audioUrl;
//         audioRef.current.play();
//       }
//     }
//   };

//   const toggleSave = (ayah) => {
//     if (savedAyahs.includes(ayah.number)) {
//       setSavedAyahs(savedAyahs.filter((num) => num !== ayah.number));
//     } else {
//       setSavedAyahs([...savedAyahs, ayah.number]);
//     }
//   };

//   const toggleDarkMode = () => {
//     setDarkMode(!darkMode);
//   };

//   const fetchTafseer = async (ayah) => {
//     try {
//       const response = await fetch(`https://api.quran.com/api/v4/quran/tafsir?ayah_number=${ayah.number}`);
//       const data = await response.json();
//       setTafseer(data.tafsir[0]?.text || "التفسير غير متاح حاليًا");
//       setSelectedAyah(ayah);
//     } catch (error) {
//       console.error("❌ خطأ أثناء جلب التفسير:", error);
//     }
//   };

//   const scrollToSaved = () => {
//     if (savedRef.current) {
//       savedRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <div className={`quran-container ${darkMode ? "dark-mode" : ""}`}>
//       <h1>📖 المصحف الإلكتروني</h1>
//       <button className="toggle-mode" onClick={toggleDarkMode}>
//         {darkMode ? "☀️ وضع النهار" : "🌙 وضع الليل"}
//       </button>
//       <button className="show-saved" onClick={scrollToSaved}>📜 عرض المحفوظات</button>

//       <audio ref={audioRef} />

//       {loading ? <p>⏳ جاري تحميل البيانات...</p> : null}

//       <ul>
//         {quran.map((ayah) => (
//           <li key={ayah.number} className="ayah-item" ref={savedAyahs.includes(ayah.number) ? savedRef : null}>
//             {ayah.text} ({ayah.number})
//             <button className="audio-btn" onClick={() => playAyah(ayah)}>
//               {playingAyah === ayah ? "⏹️ إيقاف" : "🔊 تشغيل"}
//             </button>
//             <button className="save-btn" onClick={() => toggleSave(ayah)}>
//               {savedAyahs.includes(ayah.number) ? "📌 محفوظ" : "📌 حفظ"}
//             </button>
//             <button className="tafseer-btn" onClick={() => fetchTafseer(ayah)}>
//               📖 التفسير
//             </button>
//           </li>
//         ))}
//       </ul>

//       {selectedAyah && (
//         <div className="tafseer-box">
//           <h3>📜 التفسير ({selectedAyah.number})</h3>
//           <p>{tafseer}</p>
//           <button onClick={() => setSelectedAyah(null)}>❌ إغلاق</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default QuranEdition;





import { useEffect, useState, useRef } from "react";
import "./QuranEdition.css";

function QuranEdition() {
  const [quran, setQuran] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playingAyah, setPlayingAyah] = useState(null);
  const [savedAyahs, setSavedAyahs] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedAyah, setSelectedAyah] = useState(null);
  const [tafseer, setTafseer] = useState("");
  const [reciter, setReciter] = useState("ar.alafasy"); // القارئ المختار
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const audioRef = useRef(new Audio());
  const savedRef = useRef(null);

  useEffect(() => {
    const fetchQuran = async () => {
      try {
        const response = await fetch("https://api.alquran.cloud/v1/quran/quran-uthmani");
        const data = await response.json();
        setQuran(data.data.surahs.flatMap((surah) => surah.ayahs));
        setLoading(false);
      } catch (error) {
        console.error("❌ خطأ أثناء جلب البيانات:", error);
        setLoading(false);
      }
    };

    fetchQuran();
  }, []);

  // تشغيل آية واحدة
  const playAyah = async (ayah) => {
  try {
    
  
    if (playingAyah === ayah) {
      stopAudio();
    } else {
      setPlayingAyah(ayah);
      const audioUrl = `https://cdn.islamic.network/quran/audio/128/${reciter}/${ayah.number}.mp3`;
      const response = await fetch(audioUrl);
        if (!response.ok) throw new Error("الرابط غير صالح أو غير مدعوم");
        
        // audioRef.current.src = audioUrl;
      audioRef.current.src = audioUrl;
      audioRef.current.play();
      audioRef.current.onended = () => setPlayingAyah(null);
    }
  } catch (error) {
    console.error("❌ خطأ في تشغيل الصوت:", error);
    alert("⚠️ تعذر تشغيل التلاوة، قد يكون الرابط غير مدعوم.");
  }
  };

  // تشغيل المصحف كاملًا
  const playAllAyahs = () => {
    if (!isPlayingAll) {
      setIsPlayingAll(true);
      playNextAyah(0);
    } else {
      stopAudio();
    }
  };

  // تشغيل الآيات واحدة تلو الأخرى
  const playNextAyah = (index) => {
    if (index >= quran.length) {
      setIsPlayingAll(false);
      return;
    }
    setCurrentIndex(index);
    const ayah = quran[index];
    const audioUrl = `https://cdn.islamic.network/quran/audio/128/${reciter}/${ayah.number}.mp3`;
    audioRef.current.src = audioUrl;
    audioRef.current.play();
    audioRef.current.onended = () => playNextAyah(index + 1);
  };

  // إيقاف التلاوة
  const stopAudio = () => {
    if (audioRef.current) {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setPlayingAyah(null);
    setIsPlayingAll(false);
    }
  };

  // حفظ الآية أو إزالتها من المحفوظات
  const toggleSave = (ayah) => {
    setSavedAyahs((prev) =>
      prev.includes(ayah.number)
        ? prev.filter((num) => num !== ayah.number)
        : [...prev, ayah.number]
    );
  };

  // تبديل وضع الليل والنهار
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // جلب التفسير للآية
  // const fetchTafseer = async (ayah) => {
  //   try {
  //     const response = await fetch(
  //       `https://api.alquran.cloud/v1/ayah/${ayah.number}/editions/ar.tafsir`
  //     );
  //     const data = await response.json();
  //     setTafseer(data?.data[0]?.text || "التفسير غير متاح حاليًا");
  //     setSelectedAyah(ayah);
  //   } catch (error) {
  //     console.error("❌ خطأ أثناء جلب التفسير:", error);
  //   }
  // };


  // جلب التفسير للآية


  
  const fetchTafseer = async (ayah) => {
    try {
      const response = await fetch(
        `https://api.alquran.cloud/v1/ayah/${ayah.number}/editions/ar.muyassar`
      );
      const data = await response.json();
      if (data?.data?.text) {
        setTafseer(data.data.text);
      } else {
        setTafseer("⚠️ التفسير غير متاح لهذه الآية.");
      }
      setSelectedAyah(ayah);
    } catch (error) {
      console.error("❌ خطأ أثناء جلب التفسير:", error);
      setTafseer("⚠️ حدث خطأ أثناء جلب التفسير.");
    }
  };
  
  
  
  


  // الانتقال إلى المحفوظات
  const scrollToSaved = () => {
    if (savedRef.current) {
      savedRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`quran-container ${darkMode ? "dark-mode" : ""}`}>
      <h1 className="quran-title">📖 المصحف الإلكتروني</h1>

      {/* تبديل وضع القراءة */}
      <button className="toggle-mode" onClick={toggleDarkMode}>
        {darkMode ? "☀️ وضع النهار" : "🌙 وضع الليل"}
      </button>

      {/* زر عرض المحفوظات */}
      <button className="show-saved" onClick={scrollToSaved}>
        📜 عرض المحفوظات
      </button>

      {/* اختيار القارئ */}
      <select onChange={(e) => setReciter(e.target.value)} value={reciter}>
        <option value="ar.alafasy">العفاسي</option>
        <option value="ar.husary">الحصري</option>
        <option value="ar.minshawi">المنشاوي</option>
        <option value="ar.abdulsamad">عبد الصمد</option>
      </select>

      {/* تشغيل المصحف بالكامل */}
      <button className="play-all" onClick={playAllAyahs}>
        {isPlayingAll ? "⏹️ إيقاف التلاوة الكاملة" : "▶️ تشغيل المصحف كاملًا"}
      </button>

      {loading ? <p>⏳ جاري تحميل البيانات...</p> : null}

      {/* عرض الآيات */}
      {/* <ul>
        {quran.map((ayah) => (
          <li
            key={ayah.number}
            className="ayah-item"
            ref={savedAyahs.includes(ayah.number) ? savedRef : null}
          >
            {ayah.text} ({ayah.number})
            <button className="audio-btn" onClick={() => playAyah(ayah)}>
              {playingAyah === ayah ? "⏹️ إيقاف" : "🔊 تشغيل"}
            </button>
            <button className="save-btn" onClick={() => toggleSave(ayah)}>
              {savedAyahs.includes(ayah.number) ? "📌 محفوظ" : "📌 حفظ"}
            </button>
            <button className="tafseer-btn" onClick={() => fetchTafseer(ayah)}>
              📖 التفسير
            </button>
          </li>
        ))}
      </ul> */}


<ul>
  {quran.map((ayah) => (
    <li key={ayah.number} className="ayah-item">
      {ayah.text} ({ayah.number})
      
      {/* زر تشغيل الصوت */}
      <button className="audio-btn" onClick={() => playAyah(ayah)}>
        {playingAyah === ayah ? "⏹️ إيقاف" : "🔊 تشغيل"}
      </button>
      
      {/* زر حفظ الآية */}
      <button className="save-btn" onClick={() => toggleSave(ayah)}>
        {savedAyahs.includes(ayah.number) ? "📌 محفوظ" : "📌 حفظ"}
      </button>
      
      {/* زر جلب التفسير */}
      <button className="tafseer-btn" onClick={() => fetchTafseer(ayah)}>
        📖 التفسير
      </button>

      {/* عرض التفسير أسفل الآية عند الاختيار */}
      {selectedAyah?.number === ayah.number && (
        <div className="tafseer-box">
          <h3>📜 التفسير ({ayah.number})</h3>
          <p>{tafseer}</p>
          <button onClick={() => setSelectedAyah(null)}>❌ إغلاق</button>
        </div>
      )}
    </li>
  ))}
</ul>


      {/* عرض التفسير */}
      {selectedAyah && (
        <div className="tafseer-box">
          <h3>📜 التفسير ({selectedAyah.number})</h3>
          <p>{tafseer}</p>
          <button onClick={() => setSelectedAyah(null)}>❌ إغلاق</button>
        </div>
      )}
    </div>
  );
}

export default QuranEdition;





