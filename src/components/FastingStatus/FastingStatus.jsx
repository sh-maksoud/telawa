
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












// import { useState, useEffect, useCallback, useRef } from "react";
// import "./FastingStatus.css";

// const FastingStatus = () => {
//   const [location, setLocation] = useState(null);
//   const [fastingTimes, setFastingTimes] = useState(null);
//   const [error, setError] = useState(null);
//   const [countdown, setCountdown] = useState(null);
//   const countdownInterval = useRef(null); // ✅ استخدام useRef لحفظ المؤقت

//   // دالة لحساب الوقت المتبقي حتى الإفطار
//   const startCountdown = useCallback((maghribTime) => {
//     if (!maghribTime) return;

//     const [hours, minutes] = maghribTime.split(":");
//     const maghrib = new Date();
//     maghrib.setHours(hours, minutes, 0, 0);

//     if (countdownInterval.current) {
//       clearInterval(countdownInterval.current); // إيقاف المؤقت السابق إن وجد
//     }

//     const updateCountdown = () => {
//       const now = new Date();
//       const diff = maghrib - now;

//       if (diff > 0) {
//         setCountdown(diff);
//       } else {
//         setCountdown(0);
//         clearInterval(countdownInterval.current);
//       }
//     };

//     updateCountdown();
//     countdownInterval.current = setInterval(updateCountdown, 1000); // ✅ تخزين المؤقت في useRef
//   }, []);

//   // جلب مواقيت الصيام
//   const fetchFastingTimes = useCallback(async (lat, lng) => {
//     console.log("📍 جلب مواقيت الصيام للموقع:", lat, lng);

//     const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=2`;

//     try {
//       const response = await fetch(url);
//       const data = await response.json();

//       if (!data || !data.data || !data.data.timings) {
//         setError("❌ لم يتم العثور على بيانات المواقيت.");
//         return;
//       }

//       setFastingTimes(data.data.timings);
//       console.log("🌇 موعد الإفطار:", data.data.timings.Maghrib);
//       startCountdown(data.data.timings.Maghrib);
//     } catch (error) {
//       console.error("❌ خطأ أثناء جلب مواقيت الإمساك والإفطار:", error);
//       setError("❌ حدث خطأ أثناء جلب البيانات. حاول مرة أخرى.");
//     }
//   }, [startCountdown]);

//   // جلب الموقع الجغرافي للمستخدم
//   useEffect(() => {
//     const fetchLocation = async () => {
//       try {
//         const position = await new Promise((resolve, reject) => {
//           navigator.geolocation.getCurrentPosition(resolve, reject);
//         });
//         const { latitude, longitude } = position.coords;
//         setLocation({ lat: latitude, lng: longitude });
//         fetchFastingTimes(latitude, longitude);
//       } catch (error) {
//         console.error("❌ خطأ في تحديد الموقع:", error);
//         setError("❌ تعذر تحديد الموقع، الرجاء تمكين GPS.");
//       }
//     };

//     if (navigator.geolocation) {
//       fetchLocation();
//     } else {
//       setError("❌ المتصفح لا يدعم تحديد الموقع الجغرافي.");
//     }

//     return () => {
//       if (countdownInterval.current) {
//         clearInterval(countdownInterval.current); // تنظيف المؤقت عند إلغاء المكون
//       }
//     };
//   }, [fetchFastingTimes]);

//   // تنسيق الوقت المتبقي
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
//           <p className="fasting-info countdown-label">⏳ باقي على أذان المغرب:</p>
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








// import { useState, useEffect, useCallback } from "react";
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
//         (err) => {
//           console.error("تعذر تحديد الموقع:", err);
//           setError("تعذر تحديد الموقع، الرجاء تمكين GPS");
//         },
//         { enableHighAccuracy: true }
//       );
//     } else {
//       setError("المتصفح لا يدعم تحديد الموقع الجغرافي.");
//     }
//   }, []);

//   const fetchFastingTimes = useCallback(async (lat, lng) => {
//     console.log("📍 جلب مواقيت الصيام للموقع:", lat, lng);
//     const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=2`;

//     try {
//       const response = await fetch(url);
//       const data = await response.json();

//       if (!data || !data.data || !data.data.timings) {
//         setError("❌ لم يتم العثور على بيانات المواقيت.");
//         return;
//       }

//       setFastingTimes(data.data.timings);
//       setError(null); // ✅ إزالة الخطأ بعد نجاح الجلب
//       console.log("🌇 موعد الإفطار:", data.data.timings.Maghrib);
      
//       startCountdown(data.data.timings.Maghrib);
//     } catch (error) {
//       console.error("❌ خطأ أثناء جلب مواقيت الإمساك والإفطار:", error);
//       setError("❌ حدث خطأ أثناء جلب البيانات. حاول مرة أخرى.");
//     }
//   }, []);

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
//       }
//     };

//     updateCountdown(); // تحديث أولي
//     const interval = setInterval(updateCountdown, 1000);

//     return () => clearInterval(interval); // تنظيف المؤقت عند التغيير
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
//          <div>
//          <p className="fasting-info">🕰️ الإمساك: {fastingTimes.Imsak}</p>
//          <p className="fasting-info">🌇 الإفطار: {fastingTimes.Maghrib}</p>
//          <p className="fasting-info countdown-label">⏳ باقي على أذان المغرب:</p>
//          <p className={`timer ${countdown > 0 ? "countdown-active" : "countdown-end"}`}>
//            {formatTime(countdown)}
//          </p>
//        </div>
//      ) : (
//        <p className="fasting-info">📍 جاري تحديد موقعك...</p>
//       )}
//     </div>
//   );
// };

// export default FastingStatus;





import { useState, useEffect, useCallback } from "react";
import "./FastingStatus.css";

const FastingStatus = () => {
  const [location, setLocation] = useState(null);
  const [fastingTimes, setFastingTimes] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [retry, setRetry] = useState(0); // إعادة المحاولة

  // 🟢 دالة حساب العد التنازلي
  const startCountdown = useCallback((maghribTime) => {
    const [hours, minutes] = maghribTime.split(":").map(Number);
    const maghrib = new Date();
    maghrib.setHours(hours, minutes, 0, 0);

    const updateCountdown = () => {
      const diff = maghrib - new Date();
      if (diff <= 0) {
        clearInterval(countdownInterval);
        setCountdown("🍽️ حان وقت الإفطار!");
      } else {
        setCountdown(formatTime(diff));
      }
    };

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
    return () => clearInterval(countdownInterval);
  }, []);

  // 🟢 دالة جلب مواقيت الصلاة
  const fetchFastingTimes = useCallback(async (lat, lng) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=2`);
      const data = await response.json();

      if (!data || !data.data || !data.data.timings) {
        throw new Error("❌ لم يتم العثور على بيانات المواقيت.");
      }

      setFastingTimes(data.data.timings);
      setError(null);
      startCountdown(data.data.timings.Maghrib);
    } catch (error) {
      console.error("❌ خطأ أثناء جلب البيانات:", error);
      setError("❌ حدث خطأ أثناء جلب البيانات. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }, [startCountdown]); // 🔹 إضافة startCountdown إلى التبعيات

  // 🟢 دالة جلب الموقع
  const fetchLocation = useCallback(() => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("❌ متصفحك لا يدعم تحديد الموقع.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        fetchFastingTimes(latitude, longitude);
      },
      (err) => {
        console.error("❌ تعذر تحديد الموقع:", err);
        setError("❌ تعذر تحديد الموقع، الرجاء تمكين GPS.");
        setLoading(false);
      },
      { enableHighAccuracy: true }
    );
  }, [fetchFastingTimes]); // 🔹 إضافة fetchFastingTimes إلى التبعيات

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation, retry]); // ✅ حل مشكلة "missing dependency"

  // 🟢 تحويل الوقت إلى ساعات ودقائق وثوانٍ
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <div className="fasting-container">
      <h2 className="fasting-title">🌙 حالة الصيام اليوم</h2>

      {error && (
        <div>
          <p className="error-message">{error}</p>
          <button className="retry-button" onClick={() => setRetry(retry + 1)}>
            🔄 إعادة المحاولة
          </button>
        </div>
      )}

      {loading && <p className="loading-message">📍 جاري تحديد موقعك...</p>}

      {location && fastingTimes && !error && (
        <div>
          <p className="fasting-info">🕰️ الإمساك: {fastingTimes.Imsak}</p>
          <p className="fasting-info">🌄 أذان الفجر: {fastingTimes.Fajr}</p>
          <p className="fasting-info">🌇 أذان المغرب: {fastingTimes.Maghrib}</p>
          <p className="fasting-info countdown-label">⏳ باقي على أذان المغرب:</p>
          <p className={`timer ${countdown > 0 ? "countdown-active" : "countdown-end"}`}>
            {countdown ? countdown : "🍽️ حان وقت الإفطار!"}
          </p>
        </div>
      )}
    </div>
  );
};

export default FastingStatus;
