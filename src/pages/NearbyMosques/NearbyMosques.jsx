import { useState, useEffect } from "react";
import "./NearbyMosques.css";

const NearbyMosques = () => {
  const [location, setLocation] = useState(null);
  const [mosques, setMosques] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          fetchMosques(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.error("خطأ في تحديد الموقع:", err); // ✅ طباعة الخطأ لاستخدام المتغير
          setError("تعذر تحديد الموقع، الرجاء تمكين GPS");
        },
        { enableHighAccuracy: true }
      );
    } else {
      setError("المتصفح لا يدعم تحديد الموقع الجغرافي.");
    }
  }, []);

  const fetchMosques = async (lat, lng) => {
    const apiKey = "YOUR_GOOGLE_MAPS_API_KEY"; // 🔴 استبدلها بمفتاحك الخاص
    const radius = 5000; // نصف قطر البحث بالأمتار (5 كم)
    const type = "mosque";
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=${type}&key=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.results) {
        setMosques(data.results);
      } else {
        setError("لم يتم العثور على مساجد قريبة.");
      }
    } catch (error) {
      console.error("حدث خطأ أثناء جلب بيانات المساجد:", error); // ✅ تسجيل الخطأ
      setError("حدث خطأ أثناء جلب بيانات المساجد.");
    }
  };

  return (
    <div className="mosques-container">
      <h1 className="nearby-mosques-title">🕌 المساجد القريبة منك</h1>
      {error && <p className="error-message">{error}</p>} {/* ✅ عرض الخطأ عند الحاجة */}
      {!location && !error && <p>جاري تحديد موقعك...</p>}

      {location && (
        <ul className="mosques-list">
          {mosques.length > 0 ? (
            mosques.map((mosque, index) => (
              <li key={index} className="mosque-card">
                <h3>{mosque.name}</h3>
                <p>📍 {mosque.vicinity}</p>
              </li>
            ))
          ) : (
            <p>لا توجد بيانات متاحة حاليًا، يرجى المحاولة لاحقًا.</p>
          )}
        </ul>
      )}
    </div>
  );
};

export default NearbyMosques;
