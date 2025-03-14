


// import { useParams } from "react-router-dom";
// import { useState, useEffect } from "react";

// const SurahPage = () => {
//   const { surahId } = useParams();
//   const [surah, setSurah] = useState(null);

//   useEffect(() => {
//     fetch(`https://api.alquran.cloud/v1/surah/${surahId}`)
//       .then((response) => response.json())
//       .then((data) => setSurah(data.data))
//       .catch((error) => console.error("Error fetching surah:", error));
//   }, [surahId]);

//   return (
//     <div className="container text-center py-5">
//       {surah ? (
//         <>
//           <h1 className="fw-bold text-primary">{surah.name} ({surah.englishName})</h1>
//           <p className="text-muted">
//             عدد الآيات: {surah.numberOfAyahs} |  
//             {surah.revelationType === "Meccan" ? " مكية" : " مدنية"}
//           </p>
//           <hr />
//           <div className="text-right">
//             {surah.ayahs.map((ayah) => (
//               <p key={ayah.number} className="lead my-3">
//                 {ayah.text} <span className="badge bg-secondary">({ayah.numberInSurah})</span>
//               </p>
//             ))}
//           </div>
//         </>
//       ) : (
//         <p>جاري تحميل السورة...</p>
//       )}
//     </div>
//   );
// };

// export default SurahPage;



import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const SurahPage = () => {
  const { surahId } = useParams();
  const [surah, setSurah] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://api.alquran.cloud/v1/surah/${surahId}`)
      .then((response) => response.json())
      .then((data) => setSurah(data.data))
      .catch((error) => console.error("Error fetching surah:", error));
  }, [surahId]);

  return (
    <div className="container text-center py-5">
      {/* زر الرجوع الثابت */}
      <button className="back-button" onClick={() => navigate(-1)}>⬅ رجوع</button>

      {surah ? (
        <>
          <h1 className="fw-bold text-primary">{surah.name} ({surah.englishName})</h1>
          <p className="text-muted">
            عدد الآيات: {surah.numberOfAyahs} | {surah.revelationType === "Meccan" ? "مكية" : "مدنية"}
          </p>
          <hr />

          <div className="text-right">
            {surah.ayahs.map((ayah) => (
              <p key={ayah.number} className="lead my-3">
                {ayah.text} <span className="badge bg-secondary">({ayah.numberInSurah})</span>
              </p>
            ))}
          </div>
        </>
      ) : (
        <p>جاري تحميل السورة...</p>
      )}
    </div>
  );
};

export default SurahPage;

