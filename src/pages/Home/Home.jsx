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

//   // const formattedTime = currentTime.toLocaleTimeString("ar-EG", {
//   //   hour: "2-digit",
//   //   minute: "2-digit",
//   //   second: "2-digit",
//   // });

//   // const formattedDate = currentTime.toLocaleDateString("ar-EG", {
//   //   weekday: "long",
//   //   year: "numeric",
//   //   month: "long",
//   //   day: "numeric",
//   // });

//   const hour = currentTime.getHours();
//   const isNight = hour >= 18 || hour < 6;
//   const icon = isNight ? "🌙" : "🌞"; // أيقونة الليل والنهار
//   const iconStyle = isNight ? { color: "#00AA00" } : {}; // الأخضر الزاهي

//   return (
//     <div className="home-container">
//       {/* <div className="time-box">
//         <h3>📅 {formattedDate}</h3>
//         <h4>⏰ {formattedTime}</h4>
//       </div> */}

//       <h1 className="welcome-text">
//         <span style={iconStyle}>{icon}</span> مرحبًا بك في{" "}
//         <span className="brand-text">تلاوة وذكر</span>
//       </h1>

//       <p className="description">
//         استمع للبث المباشر، وداوم على الأذكار، وتابع مواقيت الصلاة بسهولة.
//       </p>

//       <div className="buttons-container">
//         <Link to="/azkar" className="btn-custom">📜 الأذكار اليومية</Link>
//         <Link to="/radio" className="btn-custom">🎙️ مشغل الراديو</Link>
//         <Link to="/prayer-times" className="btn-custom">🕌 مواقيت الصلاة</Link>
//         <Link to="/quran" className="btn-custom">📖 القرآن الكريم</Link>
//         <Link to="/sebha" className="btn-custom">📿 السبحة الإلكترونية</Link>
//         <Link to="/self-assessment" className="btn-custom">🎯حاسبوا أنفسكم </Link>

//       </div>
//     </div>
//   );
// };

// export default Home;






// // import { NavLink } from "react-router-dom";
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

//   const hour = currentTime.getHours();
//   const isNight = hour >= 18 || hour < 6;
//   const icon = isNight ? "🌙" : "🌞"; // أيقونة الليل والنهار
//   const iconStyle = isNight ? { color: "#00AA00" } : {}; // الأخضر الزاهي

//   return (
//     <div className="home-container">
//       <h1 className="welcome-text">
//         <span style={iconStyle}>{icon}</span> مرحبًا بك في{" "}
//         <span className="brand-text">تلاوة وذكر</span>
//       </h1>

//       <p className="description">
//         استمع للبث المباشر، وداوم على الأذكار، وتابع مواقيت الصلاة بسهولة.
//       </p>

//       <div className="buttons-container">
//         {/* <NavLink
//           to="/azkar"
//           className={({ isActive }) => (isActive ? "btn-custom active-link" : "btn-custom")}
//         >
//           📜 الأذكار اليومية
//         </NavLink>
//         <NavLink
//           to="/radio"
//           className={({ isActive }) => (isActive ? "btn-custom active-link" : "btn-custom")}
//         >
//           🎙️ مشغل الراديو
//         </NavLink>
//         <NavLink
//           to="/prayer-times"
//           className={({ isActive }) => (isActive ? "btn-custom active-link" : "btn-custom")}
//         >
//           🕌 مواقيت الصلاة
//         </NavLink>
//         <NavLink
//           to="/quran"
//           className={({ isActive }) => (isActive ? "btn-custom active-link" : "btn-custom")}
//         >
//           📖 القرآن الكريم
//         </NavLink>
//         <NavLink
//           to="/sebha"
//           className={({ isActive }) => (isActive ? "btn-custom active-link" : "btn-custom")}
//         >
//           📿 السبحة الإلكترونية
//         </NavLink>
//         <NavLink
//           to="/self-assessment"
//           className={({ isActive }) => (isActive ? "btn-custom active-link" : "btn-custom")}
//         >
//           🎯حاسبوا أنفسكم
//         </NavLink> */}


        
// <Link to="/azkar" className="btn-custom">📜 الأذكار اليومية</Link>
// <Link to="/radio" className="btn-custom">🎙️ مشغل الراديو</Link>
// <Link to="/prayer-times" className="btn-custom">🕌 مواقيت الصلاة</Link>
// <Link to="/quran" className="btn-custom">📖 القرآن الكريم</Link>
// <Link to="/sebha" className="btn-custom">📿 السبحة الإلكترونية</Link>
// <Link to="/self-assessment" className="btn-custom">🎯حاسبوا أنفسكم</Link>
//       </div>
//     </div>
//   );
// };

// export default Home;






// import { Link } from "react-router-dom";
// import "./Home.css";

// const Home = () => {
//   return (
//     <div className="home-container">
//       <h1>مرحبًا بك في 📖 تلاوة وذكر</h1>
//       <div className="buttons-container">
//         <Link to="/azkar" className="btn-custom">📜 الأذكار اليومية</Link>
//         <Link to="/radio" className="btn-custom">🎙️ مشغل الراديو</Link>
//         <Link to="/prayer-times" className="btn-custom">🕌 مواقيت الصلاة</Link>
//         <Link to="/quran" className="btn-custom">📖 القرآن الكريم</Link>
//         <Link to="/sebha" className="btn-custom">📿 السبحة الإلكترونية</Link>
//         <Link to="/self-assessment" className="btn-custom">🎯حاسبوا أنفسكم</Link>
//       </div>
//     </div>
//   );
// };

// export default Home;



import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  // قائمة الأحاديث مع الشرح
  const ahadith = [
    {
      text: "قال رسول الله ﷺ: (خيركم من تعلم القرآن وعلمه) – البخاري.",
      explanation: "يدل الحديث على فضل تعلم القرآن وتعليمه، وأن أفضل الناس هم الذين يهتمون بكتاب الله تلاوةً وفهمًا وتعليمًا."
    },
    {
      text: "قال رسول الله ﷺ: (اتق الله حيثما كنت) – الترمذي.",
      explanation: "يوجهنا الحديث إلى مراقبة الله في كل أفعالنا، سواء كنا بين الناس أو بمفردنا، فالتقوى لا ترتبط بمكان أو زمان."
    },
    {
      text: "قال رسول الله ﷺ: (المسلم من سلم المسلمون من لسانه ويده) – البخاري.",
      explanation: "يبين الحديث أن المسلم الحقيقي هو الذي لا يؤذي الآخرين، لا بالكلام الجارح ولا بالأفعال المؤذية."
    }
  ];

  // اختيار حديث اليوم بناءً على التاريخ
  const dailyHadith = ahadith[new Date().getDate() % ahadith.length];

  return (
    <div className="home-container">
      <h1>مرحبًا بك في 📖 تلاوة وذكر</h1>
      
      {/* حديث اليوم مع الشرح */}
      <div className="hadith-box">
        <h3>📜 حديث اليوم</h3>
        <p className="hadith-text">🕌 {dailyHadith.text}</p>
        <p className="hadith-explanation">✨ {dailyHadith.explanation}</p>
      </div>

      {/* الأزرار */}
      <div className="buttons-container">
        <Link to="/azkar" className="btn-custom">📜 الأذكار اليومية</Link>
        <Link to="/radio" className="btn-custom">🎙️ مشغل الراديو</Link>
        <Link to="/prayer-times" className="btn-custom">🕌 مواقيت الصلاة</Link>
        <Link to="/quran" className="btn-custom">📖 القرآن الكريم</Link>
        <Link to="/sebha" className="btn-custom">📿 السبحة الإلكترونية</Link>
        <Link to="/self-assessment" className="btn-custom">🎯حاسبوا أنفسكم</Link>
      </div>
    </div>
  );
};

export default Home;
