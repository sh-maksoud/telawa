

// import { Link } from "react-router-dom";
// import "./Navbar.css";

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       <div className="navbar-logo">📻 Quran Radio</div>
//       <div className="navbar-links">
//         <Link to="/">🏠 الرئيسية</Link>
//         <Link to="/azkar">📿 الأذكار</Link>
//         <Link to="/radio">🎧 مشغل الراديو</Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// import { Link } from "react-router-dom";
// import "./Navbar.css";

// const Navbar = () => {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
//       <div className="container">
//         <Link className="navbar-brand fw-bold" to="/">📻 إذاعة القرآن الكريم</Link>
//         <div className="collapse navbar-collapse">
//           <ul className="navbar-nav ms-auto">
//             <li className="nav-item">
//               <Link className="nav-link" to="/azkar">📿 الأذكار</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/radio">🎙️ مشغل الراديو</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/prayer-times">🕌 مواقيت الصلاة</Link>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        {/* شعار الموقع */}
        <Link className="navbar-logo" to="/" onClick={closeMenu}>
          📖 تلاوة وذكر
        </Link>

        {/* زر القائمة للجوال */}
        <div className="menu-icon" onClick={toggleMenu} aria-label="Toggle Menu">
          &#9776;
        </div>

        {/* روابط القائمة */}
        <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/azkar" onClick={closeMenu}>📜 الأذكار</Link></li>
          <li><Link to="/radio" onClick={closeMenu}>🎙️ مشغل الراديو</Link></li>
          <li><Link to="/prayer-times" onClick={closeMenu}>🕌 مواقيت الصلاة</Link></li>
          <li><Link to="/quran" onClick={closeMenu}>📖 القرآن الكريم</Link></li>
          <li><Link to="/sebha" onClick={closeMenu}> 📿 السبحة الإلكترونية</Link></li>
          <li><Link to="/self-assessment" onClick={closeMenu}>🎯حاسبوا أنفسكم </Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
