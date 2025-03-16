import { useState, useEffect } from "react";
import moment from "moment-hijri";
import "moment/locale/ar";
import "./HijriCalendar.css";

const HijriCalendar = () => {
  const currentDate = moment(); // تحديد التاريخ الحالي مباشرةً
  const [daysInMonth, setDaysInMonth] = useState([]);

  useEffect(() => {
    const hijriYear = currentDate.iYear();
    const hijriMonthName = currentDate.locale("ar").format("iMMMM");
    const daysCount = currentDate.endOf("iMonth").iDate();

    // توليد أيام الشهر الهجري
    setDaysInMonth(Array.from({ length: daysCount }, (_, i) => i + 1));

    // تحديث عنوان الصفحة
    document.title = `📆 ${hijriMonthName} ${hijriYear} هـ`;
  }, []);

  return (
    <div className="calendar-container">
      <h1 className="calendar-title">📆 التقويم الهجري</h1>
      <h2 className="calendar-date">
        {currentDate.locale("ar").format("iMMMM iYYYY هـ")}
      </h2>
      <h3 className="calendar-today">
        اليوم: {moment().format("iD iMMMM iYYYY هـ | DD MMMM YYYY")}
      </h3>

      <div className="calendar-grid">
        {daysInMonth.map((day) => (
          <div key={day} className="calendar-day">
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HijriCalendar;
