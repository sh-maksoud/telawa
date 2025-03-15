
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Navbar from "./components/Navbar/Navbar"; 
// import Azkar from "./components/Azkar";
// import RadioPlayer from "./components/RadioPlayer";
// import PrayerTimes from "./components/PrayerTimes/PrayerTimes";
// import QuranReader from "./components/Quran/QuranReader";
// import SurahPage from "./components/Quran/SurahPage";
// import Home from "./pages/Home/Home";
// import Sebha from "./pages/Sebha/Sebha";
// import Footer from "./components/Footer";
// import './App.css';


// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-light d-flex flex-column">
//         <Header />
//         <hr className="my-4 border-primary" /> 

//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/azkar" element={<Azkar />} />
//           <Route path="/radio" element={<RadioPlayer />} />
//           <Route path="/prayer-times" element={<PrayerTimes />} />
//           <Route path="/quran" element={<QuranReader />} />
//           <Route path="/quran/:surahId" element={<SurahPage />} />
//           <Route path="/sebha" element={<Sebha />} />
//         </Routes>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;





// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { FaRegClock, FaCalendarAlt } from "react-icons/fa";
// import { motion } from "framer-motion";
// import Header from "./components/Header";
// import Navbar from "./components/Navbar/Navbar"; 
// import Azkar from "./components/Azkar/Azkar";
// import RadioPlayer from "./components/RadioPlayer/RadioPlayer";
// import PrayerTimes from "./components/PrayerTimes/PrayerTimes";
// import QuranReader from "./components/Quran/QuranReader";
// import SurahPage from "./components/Quran/SurahPage";
// import Home from "./pages/Home/Home";
// import Sebha from "./pages/Sebha/Sebha";
// import SelfAssessment from "./components/SelfAssessment/SelfAssessment";
// import Footer from "./components/Footer";
// import "./App.css";
// import { useState, useEffect } from "react";

// function App() {
//   const [currentTime, setCurrentTime] = useState(new Date());

//   useEffect(() => {
//     const timer = setInterval(() => setCurrentTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const formattedTime = currentTime.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
//   const formattedDate = currentTime.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

//   return (
//     <Router>
//       <div className="App">
//         <Header />

//         {/* عرض الوقت والتاريخ مع تأثير الحركة */}
//         <motion.div 
//           className="date-time-container"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1.5 }}
//         >
//           <div className="date-box">
//             <FaCalendarAlt size={22} />
//             <span>{formattedDate}</span>
//           </div>
//           <div className="time-box">
//             <FaRegClock size={22} />
//             <span>{formattedTime}</span>
//           </div>
//         </motion.div>

//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/azkar" element={<Azkar />} />
//           <Route path="/radio" element={<RadioPlayer />} />
//           <Route path="/prayer-times" element={<PrayerTimes />} />
//           <Route path="/quran" element={<QuranReader />} />
//           <Route path="/quran/:surahId" element={<SurahPage />} />
//           <Route path="/sebha" element={<Sebha />} />
//           <Route path="/self-assessment" element={<SelfAssessment />} />
          
//         </Routes>
        
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;




import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FaRegClock, FaCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar"; 
import Azkar from "./components/Azkar/Azkar";
import RadioPlayer from "./components/RadioPlayer/RadioPlayer";
import PrayerTimes from "./components/PrayerTimes/PrayerTimes";
import QuranReader from "./components/Quran/QuranReader";
import { RadioProvider } from "./context/RadioContext";
import SurahPage from "./components/Quran/SurahPage";
import Home from "./pages/Home/Home";
import Sebha from "./pages/Sebha/Sebha";
// import HijriCalendar from "./pages/HijriCalendar";
// import QiblaDirection from "./pages/QiblaDirection";
// import ProphetsStories from "./pages/ProphetsStories";
// import NearbyMosques from "./pages/NearbyMosques";
// import IslamicLectures from "./pages/IslamicLectures";
// import ReminderMessages from "./pages/ReminderMessages";
// import AutoAzkar from "./pages/AutoAzkar";
// import Supplications from "./pages/Supplications";
// import IslamicNasheeds from "./pages/IslamicNasheeds";

import SelfAssessment from "./components/SelfAssessment/SelfAssessment";
import Footer from "./components/Footer";
import moment from "moment-hijri"; 
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // الحصول على التاريخ الميلادي
  const formattedTime = currentTime.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const formattedDate = currentTime.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  // الحصول على التاريخ الهجري باستخدام moment-hijri
  const hijriDate = moment(currentTime).format("iD iMMMM iYYYY هـ");

  return (
    <RadioProvider>
    <Router>
      <div className="App">
        <Header />

        {/* عرض الوقت والتاريخ مع تأثير الحركة */}
        {/* <motion.div 
          className="date-time-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div className="date-box">
            <FaCalendarAlt size={22} />
            <span>{formattedDate}</span>
          </div>
          <div className="date-box hijri">
            <FaCalendarAlt size={22} />
            <span>{hijriDate}</span>
          </div>
          <div className="time-box">
            <FaRegClock size={22} />
            <span>{formattedTime}</span>
          </div>
        </motion.div> */}


<motion.div 
  className="date-time-container"
  initial={{ opacity: 0, y: -10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>
  <div className="date-box">
    <FaCalendarAlt size={22} />
    <span>{formattedDate}</span>
  </div>
  <div className="date-box hijri">
    <FaCalendarAlt size={22} />
    <span >{hijriDate}</span>
  </div>
  <div className="time-box">
    <FaRegClock size={22} />
    <span style={{ fontWeight: "bold" }}>{formattedTime}</span>
  </div>
</motion.div>


        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/azkar" element={<Azkar />} />
          <Route path="/radio" element={<RadioPlayer />} />
          <Route path="/prayer-times" element={<PrayerTimes />} />
          <Route path="/quran" element={<QuranReader />} />
          <Route path="/quran/:surahId" element={<SurahPage />} />
          <Route path="/sebha" element={<Sebha />} />
          <Route path="/self-assessment" element={<SelfAssessment />} />
          {/* <Route path="/hijri-calendar" element={<HijriCalendar />} />
          <Route path="/qibla-direction" element={<QiblaDirection />} />
          <Route path="/prophets-stories" element={<ProphetsStories />} />
          <Route path="/nearby-mosques" element={<NearbyMosques />} />
          <Route path="/islamic-lectures" element={<IslamicLectures />} />
          <Route path="/reminder-messages" element={<ReminderMessages />} />
          <Route path="/auto-azkar" element={<AutoAzkar />} />
          <Route path="/supplications" element={<Supplications />} />
          <Route path="/islamic-nasheeds" element={<IslamicNasheeds />} /> */}
        </Routes>
        
        <Footer />
      </div>
    </Router>
    </RadioProvider>
  );
}

export default App;
