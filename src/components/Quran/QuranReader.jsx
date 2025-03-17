




// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "./Quran.css"; 

// const QuranReader = () => {
//   const [surahs, setSurahs] = useState([]);

//   useEffect(() => {
//     fetch("https://api.alquran.cloud/v1/surah")
//       .then((response) => response.json())
//       .then((data) => setSurahs(data.data))
//       .catch((error) => console.error("Error fetching surahs:", error));
//   }, []);

//   return (
//     <div className="container text-center py-5">
//       <h1 className="fw-bold text-success">📖 القرآن الكريم</h1>
//       <p className="lead text-muted">اختر السورة التي تريد قراءتها</p>

//       <div className="surah-grid">
//         {surahs.map((surah) => (
//           <Link
//             key={surah.number}
//             to={`/quran/${surah.number}`}
//             className="surah-card"
//           >
//             {/* <div className="surah-number">{surah.number}</div> */}
//             <div
//   className="surah-number"
//   style={{
//     background: "#007bff", 
//   }}
// >
//   {surah.number}
// </div>
//             <div className="surah-info">
//               <h4 className="surah-name">{surah.name} ({surah.englishName})</h4>
//               <p className="surah-details">
//                 {surah.numberOfAyahs} آية | {surah.revelationType === "Meccan" ? "مكية" : "مدنية"}
//               </p>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default QuranReader;




import { useState, useEffect } from "react";
import "./QuranReader.css";

const recitations = [
  { id: 1, name: "عبد الباسط عبد الصمد", url: "https://server8.mp3quran.net/basit/001.mp3" },
  { id: 2, name: "مشاري العفاسي", url: "https://server12.mp3quran.net/afs/001.mp3" },
  { id: 3, name: "سعد الغامدي", url: "https://server8.mp3quran.net/s_gmd/001.mp3" },
];

const tafsirOptions = [
  { id: 1, name: "تفسير ابن كثير", url: "https://quran.com/tafsir/ibn-kathir" },
  { id: 2, name: "تفسير السعدي", url: "https://quran.com/tafsir/saadi" },
  { id: 3, name: "تفسير الطبري", url: "https://quran.com/tafsir/tabari" },
];

const QuranReader = () => {
  const [currentRecitation, setCurrentRecitation] = useState(null);
  const [selectedTafsir, setSelectedTafsir] = useState(null);
  const [savedAyah, setSavedAyah] = useState(() => {
    return parseInt(localStorage.getItem("savedAyah")) || 1;
  });

  useEffect(() => {
    localStorage.setItem("savedAyah", savedAyah);
  }, [savedAyah]);

  return (
    <div className="reader-container">
      <h1 className="quran-title">📖 المصحف الإلكتروني</h1>
      <p className="subtitle">اقرأ واستمع للقرآن الكريم مع التفسير</p>

      <h2 className="section-title">📖 قراءة القرآن</h2>
      <div className="quran-viewer">
        <iframe
          src={`https://quran.com/${savedAyah}`}
          title="Quran Viewer"
          className="quran-frame"
        ></iframe>
        <div className="ayah-controls">
          <button onClick={() => setSavedAyah(savedAyah > 1 ? savedAyah - 1 : 1)} className="prev-ayah">← السابق</button>
          <button onClick={() => setSavedAyah(savedAyah + 1)} className="next-ayah">التالي →</button>
        </div>
      </div>

      <h2 className="section-title">🎧 التلاوات الصوتية</h2>
      <div className="recitation-list">
        {recitations.map((reciter) => (
          <div key={reciter.id} className="reciter-card" onClick={() => setCurrentRecitation(reciter)}>
            <h3>{reciter.name}</h3>
          </div>
        ))}
      </div>

      {currentRecitation && (
        <div className="player-container">
          <h2>التلاوة: {currentRecitation.name}</h2>
          <audio controls autoPlay>
            <source src={currentRecitation.url} type="audio/mpeg" />
            متصفحك لا يدعم تشغيل الصوت.
          </audio>
          <button onClick={() => setCurrentRecitation(null)} className="stop-audio">🛑 إيقاف التلاوة</button>
        </div>
      )}

      <h2 className="section-title">📖 تفسير القرآن</h2>
      <div className="tafsir-list">
        {tafsirOptions.map((tafsir) => (
          <div key={tafsir.id} className="tafsir-card" onClick={() => setSelectedTafsir(tafsir)}>
            <h3>{tafsir.name}</h3>
          </div>
        ))}
      </div>

      {selectedTafsir && (
        <div className="tafsir-container">
          <h2>{selectedTafsir.name}</h2>
          <a href={selectedTafsir.url} target="_blank" rel="noopener noreferrer">عرض التفسير</a>
        </div>
      )}
    </div>
  );
};

export default QuranReader;



