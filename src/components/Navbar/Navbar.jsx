
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const links = [
    { path: "/azkar", label: "📜 الأذكار" },
    { path: "/radio", label: "🎙️ مشغل الراديو" },
    { path: "/prayer-times", label: "🕌 مواقيت الصلاة" },
    { path: "/quran", label: "📖 القرآن الكريم" },
    { path: "/sebha", label: "📿 السبحة الإلكترونية" },
    { path: "/self-assessment", label: "🎯 حاسبوا أنفسكم" },
    { path: "/hijri-calendar", label: "📅 التقويم الهجري" },
    { path: "/qibla-direction", label: "🕋 اتجاه القبلة" },
    { path: "/prophets-stories", label: "📚 قصص الأنبياء والصحابة" },
    { path: "/nearby-mosques", label: "🕌 المساجد القريبة" },
    { path: "/islamic-lectures", label: "💡 دروس دينية" },
    { path: "/supplications", label: "🤲 أدعية من القرآن الكريم" },
    { path: "/islamic-nasheeds", label: "🎵 أناشيد إسلامية" },
    { path: "/ruqya", label: "🛡️ الرقية الشرعية" },
    { path: "/booking", label: "📌 حجز تحفيظ قرآن أونلاين" },
    { path: "/religious-questions", label: "🤔 أسئلة دينية" },
    { path: "/hajj-umrah-details", label: "🌆 حج و عمرة" }, 
    { path: "/quran-edition", label: "🌆   المصحف الإلكتروني" }, 
    { path: "/wudu-prayer", label: "🚿 تعليم الوضوء والصلاة" },
    { path: "/fasting-status", label: "🌙 حالة الصيام اليوم " },
    { path: "/tajweed-rules", label: "📚 انواع التجويد" },
    { path: "/prayer-types", label: "🕌 انواع الصلوات" },
    { path: "/hisn-muslim", label: "🤲 حصن المسلم" },
    { path: "/quran-words", label: "🔍 معاني كلمات القرآن الصعبة" },
    // { path: "/quran-parsing", label: "✍️ إعراب القرآن" },
  ];

  return (
    <nav className="navbar">
      {/* العنوان في المنتصف */}
      <div className="navbar-title">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          📖 تلاوة وذكر
        </Link>
      </div>

      {/* أيقونة القائمة للجوال */}
      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? "✖" : "☰"}
      </div>

      {/* الروابط */}
      <div className={`navbar-links-container ${menuOpen ? "active" : ""}`}>
        <div className="navbar-links-row">
          {links.slice(0, 8).map((link, index) => (
            <Link key={index} to={link.path} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="navbar-links-row">
          {links.slice(8).map((link, index) => (
            <Link key={index} to={link.path} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;







