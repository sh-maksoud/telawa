
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FaRegClock, FaCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { ToastContainer } from "react-toastify";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar"; 
import Azkar from "./components/Azkar/Azkar";
import { RadioProvider } from "./context/RadioContext";
import RadioPlayer from "./components/RadioPlayer/RadioPlayer";
import PrayerTimes from "./components/PrayerTimes/PrayerTimes";
import QuranReader from "./components/Quran/QuranReader";

import SurahPage from "./components/Quran/SurahPage";
import Home from "./pages/Home/Home";
import Sebha from "./pages/Sebha/Sebha";
import HijriCalendar from "./pages/HijriCalendar/HijriCalendar";
import QiblaDirection from "./pages/QiblaDirection/QiblaDirection";
import ProphetsStories from "./pages/ProphetsStories/ProphetsStories";
import NearbyMosques from "./pages/NearbyMosques/NearbyMosques";
import IslamicLectures from "./pages/IslamicLectures/IslamicLectures";
import Supplications from "./pages/Supplications/Supplications";
import IslamicNasheeds from "./pages/IslamicNasheeds/IslamicNasheeds";
import Ruqya from "./pages/Ruqya/Ruqya";
import BookingPage from "./components/BookingPage/BookingPage";
import SelfAssessment from "./components/SelfAssessment/SelfAssessment";
import HajjUmrahDetails from "./pages/HajjUmrahDetails/HajjUmrahDetails";
import Footer from "./components/Footer";
import moment from "moment-hijri"; 
import ReligiousQuestions from "./pages/ReligiousQuestions/ReligiousQuestions";
import QuranEdition from "./pages/QuranEdition/QuranEdition"
import WuduPrayer from "./pages/WuduPrayer/WuduPrayer"
import FastingStatus from "./components/FastingStatus/FastingStatus";
import TajweedRules from "./pages/TajweedRules/TajweedRules";
import PrayerTypes from "./pages/PrayerTypes/PrayerTypes";
import HisnMuslim from "./pages/HisnMuslim/HisnMuslim";
import QuranWords from "./pages/QuranWords/QuranWords";
// import QuranParsing from "./pages/QuranParsing/QuranParsing";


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
    
    <Router>
      <RadioProvider>
      <div className="App">
        <Header />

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

        <ToastContainer />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/azkar" element={<Azkar />} />
          <Route path="/radio" element={<RadioPlayer />} />
          <Route path="/prayer-times" element={<PrayerTimes />} />
          <Route path="/quran" element={<QuranReader />} />
          <Route path="/quran/:surahId" element={<SurahPage />} />
          <Route path="/sebha" element={<Sebha />} />
          <Route path="/self-assessment" element={<SelfAssessment />} />
          <Route path="/hijri-calendar" element={<HijriCalendar />} />
          <Route path="/qibla-direction" element={<QiblaDirection />} />
          <Route path="/prophets-stories" element={<ProphetsStories />} />
          <Route path="/nearby-mosques" element={<NearbyMosques />} />
          <Route path="/islamic-lectures" element={<IslamicLectures />} />
          <Route path="/supplications" element={<Supplications />} />
          <Route path="/islamic-nasheeds" element={<IslamicNasheeds />} />
          <Route path="/ruqya" element={<Ruqya />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/religious-questions" element={<ReligiousQuestions />} />
          <Route path="/hajj-umrah-details" element={<HajjUmrahDetails />} />
          <Route path="/quran-edition" element={<QuranEdition />} />
          <Route path="/wudu-prayer" element={<WuduPrayer />} />
          <Route path="/fasting-status" element={<FastingStatus />} />
          <Route path="/tajweed-rules" element={<TajweedRules />} />
          <Route path="/prayer-types" element={<PrayerTypes />} />
          <Route path="/hisn-muslim" element={<HisnMuslim />} />
          <Route path="/quran-words" element={<QuranWords />} />
          {/* <Route path="/quran-parsing" element={<QuranParsing />} /> */}

          
        </Routes>

        
        <Footer />
      </div>
      </RadioProvider>
    </Router>
    
  );
}

export default App;
