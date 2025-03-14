




import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Quran.css"; 

const QuranReader = () => {
  const [surahs, setSurahs] = useState([]);

  useEffect(() => {
    fetch("https://api.alquran.cloud/v1/surah")
      .then((response) => response.json())
      .then((data) => setSurahs(data.data))
      .catch((error) => console.error("Error fetching surahs:", error));
  }, []);

  return (
    <div className="container text-center py-5">
      <h1 className="fw-bold text-success">📖 القرآن الكريم</h1>
      <p className="lead text-muted">اختر السورة التي تريد قراءتها</p>

      <div className="surah-grid">
        {surahs.map((surah) => (
          <Link
            key={surah.number}
            to={`/quran/${surah.number}`}
            className="surah-card"
          >
            {/* <div className="surah-number">{surah.number}</div> */}
            <div
  className="surah-number"
  style={{
    background: "#007bff", 
  }}
>
  {surah.number}
</div>
            <div className="surah-info">
              <h4 className="surah-name">{surah.name} ({surah.englishName})</h4>
              <p className="surah-details">
                {surah.numberOfAyahs} آية | {surah.revelationType === "Meccan" ? "مكية" : "مدنية"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuranReader;
