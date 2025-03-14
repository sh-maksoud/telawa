// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import "./Home.css";

// const Home = () => {
//   const [currentTime, setCurrentTime] = useState(new Date());

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const formattedTime = currentTime.toLocaleTimeString("ar-EG", {
//     hour: "2-digit",
//     minute: "2-digit",
//     second: "2-digit",
//   });

//   const formattedDate = currentTime.toLocaleDateString("ar-EG", {
//     weekday: "long",
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//   });

//   const hour = currentTime.getHours();
//   const isNight = hour >= 18 || hour < 6;
//   const icon = isNight ? "🌙" : "🌞";
//   const iconStyle = isNight ? { color: "#444" } : { color: "#f39c12" };

//   return (
//     <div className="home-container">
//       <div className="time-box">
//         <h3>📅 {formattedDate}</h3>
//         <h4>⏰ {formattedTime}</h4>
//       </div>

//       <hr className="separator" />

//       <h1 className="welcome-text">
//         <span style={iconStyle}>{icon}</span> مرحبًا بك في{" "}
//         <span className="highlight">تلاوة وذكر</span>
//       </h1>

//       <p className="lead-text">
//         استمع للبث المباشر، وداوم على الأذكار، وتابع مواقيت الصلاة بسهولة.
//       </p>

//       <div className="button-group">
//         <Link to="/azkar" className="btn custom-btn btn-warning">
//           📜 الأذكار اليومية
//         </Link>
//         <Link to="/radio" className="btn custom-btn btn-success">
//           🎙️ مشغل الراديو
//         </Link>
//         <Link to="/prayer-times" className="btn custom-btn btn-info">
//           🕌 مواقيت الصلاة
//         </Link>
//         <Link to="/quran" className="btn custom-btn btn-primary">
//           📖 القرآن الكريم
//         </Link>
//         <Link to="/sebha" className="btn custom-btn btn-dark">
//           📿 السبحة الإلكترونية
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Home;





import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Home.css";

const Home = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // const formattedTime = currentTime.toLocaleTimeString("ar-EG", {
  //   hour: "2-digit",
  //   minute: "2-digit",
  //   second: "2-digit",
  // });

  // const formattedDate = currentTime.toLocaleDateString("ar-EG", {
  //   weekday: "long",
  //   year: "numeric",
  //   month: "long",
  //   day: "numeric",
  // });

  const hour = currentTime.getHours();
  const isNight = hour >= 18 || hour < 6;
  const icon = isNight ? "🌙" : "🌞"; // أيقونة الليل والنهار
  const iconStyle = isNight ? { color: "#00AA00" } : {}; // الأخضر الزاهي

  return (
    <div className="home-container">
      {/* <div className="time-box">
        <h3>📅 {formattedDate}</h3>
        <h4>⏰ {formattedTime}</h4>
      </div> */}

      <h1 className="welcome-text">
        <span style={iconStyle}>{icon}</span> مرحبًا بك في{" "}
        <span className="brand-text">تلاوة وذكر</span>
      </h1>

      <p className="description">
        استمع للبث المباشر، وداوم على الأذكار، وتابع مواقيت الصلاة بسهولة.
      </p>

      <div className="buttons-container">
        <Link to="/azkar" className="btn-custom">📜 الأذكار اليومية</Link>
        <Link to="/radio" className="btn-custom">🎙️ مشغل الراديو</Link>
        <Link to="/prayer-times" className="btn-custom">🕌 مواقيت الصلاة</Link>
        <Link to="/quran" className="btn-custom">📖 القرآن الكريم</Link>
        <Link to="/sebha" className="btn-custom">📿 السبحة الإلكترونية</Link>
        <Link to="/self-assessment" className="btn-custom">🎯حاسبوا أنفسكم </Link>

      </div>
    </div>
  );
};

export default Home;
