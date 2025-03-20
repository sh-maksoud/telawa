
// import { useState, useEffect } from "react";
// import "./FastingStatus.css";

// const FastingStatus = () => {
//   const [location, setLocation] = useState(null);
//   const [fastingTimes, setFastingTimes] = useState(null);
//   const [error, setError] = useState(null);
//   const [countdown, setCountdown] = useState(null);

//   useEffect(() => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           const { latitude, longitude } = position.coords;
//           setLocation({ lat: latitude, lng: longitude });
//           fetchFastingTimes(latitude, longitude);
//         },
//         () => {
//           setError("تعذر تحديد الموقع، الرجاء تمكين GPS");
//         },
//         { enableHighAccuracy: true }
//       );
//     } else {
//       setError("المتصفح لا يدعم تحديد الموقع الجغرافي.");
//     }
//   }, []);

//   const fetchFastingTimes = async (lat, lng) => {
//     console.log("Fetching fasting times for:", lat, lng);

//     const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=2`;
//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       console.log("API Response:", data);

//       if (!data || !data.data || !data.data.timings) {
//         setError("❌ لم يتم العثور على بيانات المواقيت.");
//         return;
//       }

//       setFastingTimes(data.data.timings);
//       console.log("Maghrib Time:", data.data.timings.Maghrib);
//       startCountdown(data.data.timings.Maghrib);
//     } catch (error) {
//       console.error("❌ خطأ أثناء جلب مواقيت الإمساك والإفطار:", error);
//       setError("❌ حدث خطأ أثناء جلب البيانات. حاول مرة أخرى.");
//     }
//   };

//   const startCountdown = (maghribTime) => {
//     if (!maghribTime) return;

//     const [hours, minutes] = maghribTime.split(":");
//     const maghrib = new Date();
//     maghrib.setHours(hours, minutes, 0, 0);

//     const updateCountdown = () => {
//       const now = new Date();
//       const diff = maghrib - now;

//       if (diff > 0) {
//         setCountdown(diff);
//       } else {
//         setCountdown(0);
//         clearInterval(interval);
//       }
//     };

//     updateCountdown();
//     const interval = setInterval(updateCountdown, 1000);

//     return () => clearInterval(interval);
//   };

//   const formatTime = (ms) => {
//     if (!ms || ms <= 0) return "🍽️ حان وقت الإفطار!";
//     const hours = Math.floor(ms / (1000 * 60 * 60));
//     const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
//     const seconds = Math.floor((ms % (1000 * 60)) / 1000);
//     return `⏳ ${hours}h ${minutes}m ${seconds}s`;
//   };

//   return (
//     <div className="fasting-container">
//       <h2 className="fasting-title">🌙 حالة الصيام اليوم</h2>
//       {error && <p className="error-message">{error}</p>}
//       {location && fastingTimes ? (
//         <div>
//           <p className="fasting-info">🕰️ الإمساك: {fastingTimes.Imsak}</p>
//           <p className="fasting-info">🌇 الإفطار: {fastingTimes.Maghrib}</p>
//           <p className={`timer ${countdown > 0 ? "countdown-active" : "countdown-end"}`}>
//             {formatTime(countdown)}
//           </p>
//         </div>
//       ) : (
//         <p className="fasting-info">📍 جاري تحديد موقعك...</p>
//       )}
//     </div>
//   );
// };

// export default FastingStatus;







import { useState, useEffect } from "react";
import "./FastingStatus.css";

const FastingStatus = () => {
  const [location, setLocation] = useState(null);
  const [fastingTimes, setFastingTimes] = useState(null);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(null);
  let countdownInterval = null; // لحفظ المؤقت

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lng: longitude });
          fetchFastingTimes(latitude, longitude);
        },
        (err) => {
          console.error("تعذر تحديد الموقع:", err);
          setError("تعذر تحديد الموقع، الرجاء تمكين GPS");
        },
        { enableHighAccuracy: true }
      );
    } else {
      setError("المتصفح لا يدعم تحديد الموقع الجغرافي.");
    }
  }, []);

  const fetchFastingTimes = async (lat, lng) => {
    console.log("جلب مواقيت الصيام للموقع:", lat, lng);

    const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=2`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log("استجابة API:", data);

      if (!data || !data.data || !data.data.timings) {
        setError("❌ لم يتم العثور على بيانات المواقيت.");
        return;
      }

      setFastingTimes(data.data.timings);
      console.log("موعد الإفطار:", data.data.timings.Maghrib);
      startCountdown(data.data.timings.Maghrib);
    } catch (error) {
      console.error("❌ خطأ أثناء جلب مواقيت الإمساك والإفطار:", error);
      setError("❌ حدث خطأ أثناء جلب البيانات. حاول مرة أخرى.");
    }
  };

  const startCountdown = (maghribTime) => {
    if (!maghribTime) return;

    const [hours, minutes] = maghribTime.split(":");
    const maghrib = new Date();
    maghrib.setHours(hours, minutes, 0, 0);

    if (countdownInterval) {
      clearInterval(countdownInterval);
    }

    const updateCountdown = () => {
      const now = new Date();
      const diff = maghrib - now;

      if (diff > 0) {
        setCountdown(diff);
      } else {
        setCountdown(0);
        clearInterval(countdownInterval);
      }
    };

    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  };

  const formatTime = (ms) => {
    if (!ms || ms <= 0) return "🍽️ حان وقت الإفطار!";
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((ms % (1000 * 60)) / 1000);
    return `⏳ ${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <div className="fasting-container">
      <h2 className="fasting-title">🌙 حالة الصيام اليوم</h2>
      {error && <p className="error-message">{error}</p>}
      {location && fastingTimes ? (
         <div>
         <p className="fasting-info">🕰️ الإمساك: {fastingTimes.Imsak}</p>
         <p className="fasting-info">🌇 الإفطار: {fastingTimes.Maghrib}</p>
         <p className="fasting-info">🕌 صلاة المغرب: {fastingTimes.Maghrib}</p>
         <p className="fasting-info countdown-label">⏳ باقي على أذان المغرب:</p>
         <p className={`timer ${countdown > 0 ? "countdown-active" : "countdown-end"}`}>
           {formatTime(countdown)}
         </p>
       </div>
     ) : (
       <p className="fasting-info">📍 جاري تحديد موقعك...</p>
      )}
    </div>
  );
};

export default FastingStatus;

