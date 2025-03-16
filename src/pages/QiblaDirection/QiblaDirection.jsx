import  { useState, useEffect } from "react";
import "./QiblaDirection.css";

const QiblaDirection = () => {
  const [location, setLocation] = useState(null);
  const [qiblaAngle, setQiblaAngle] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude });
          calculateQiblaDirection(latitude, longitude);
        },
        (err) => {
          console.error("Error getting location:", err); // طباعة الخطأ في الكونسول
          setError("⚠️ لم يتم السماح بالوصول إلى الموقع.");
        }
        
      );
    } else {
      setError("❌ المتصفح لا يدعم تحديد الموقع الجغرافي.");
    }
  }, []);

  const calculateQiblaDirection = (lat, lon) => {
    const makkahLat = 21.4225;
    const makkahLon = 39.8262;
    const deltaLon = (makkahLon - lon) * (Math.PI / 180);
    const latRad = lat * (Math.PI / 180);
    const makkahLatRad = makkahLat * (Math.PI / 180);
    const y = Math.sin(deltaLon) * Math.cos(makkahLatRad);
    const x =
      Math.cos(latRad) * Math.sin(makkahLatRad) -
      Math.sin(latRad) * Math.cos(makkahLatRad) * Math.cos(deltaLon);
    const angle = (Math.atan2(y, x) * 180) / Math.PI;
    setQiblaAngle((angle + 360) % 360);
  };

  return (
    <div className="qibla-container">
      <h2 className="qibla-title">🕋 اتجاه القبلة</h2>
      {error ? (
        <p className="text-red-600">{error}</p>
      ) : location ? (
        <>
          <p className="qibla-location">
            📍 موقعك الحالي: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
          </p>
          <p className="qibla-angle">
            🔄 زاوية القبلة: {qiblaAngle ? `${qiblaAngle.toFixed(2)}°` : "جاري الحساب..."}
          </p>
          <div className="compass-container">
          <img
  src="https://png.pngtree.com/png-clipart/20200701/original/pngtree-geographic-compass-vector-illustration-png-image_5386962.jpg"
  alt="بوصلة"
  className="compass"
/>


            <div className="kaaba-icon">🕋</div>
          </div>
        </>
      ) : (
        <p>⏳ جاري تحديد الموقع...</p>
      )}
    </div>
  );
};

export default QiblaDirection;
