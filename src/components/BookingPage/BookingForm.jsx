import { useState } from "react";
import PropTypes from "prop-types";
import "./BookingPage.css";

const BookingForm = ({ teacher }) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [zoomLink, setZoomLink] = useState("");

  // محاكاة إنشاء رابط اجتماع Zoom
  const generateZoomLink = () => {
    const meetingId = Math.floor(1000000000 + Math.random() * 9000000000); // رقم اجتماع عشوائي
    return `https://us04web.zoom.us/j/${meetingId}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const link = generateZoomLink();
    setZoomLink(link);
    alert(`تم حجز جلسة مع ${teacher.name} يوم ${selectedDate} الساعة ${selectedTime}.\nرابط الجلسة على Zoom: ${link}`);
  };

  return (
    <div className="booking-form">
      <h3>📅 احجز موعدًا مع {teacher.name}</h3>
      <form onSubmit={handleSubmit}>
        <label>📆 اختر التاريخ:</label>
        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} required />

        <label>⏰ اختر الوقت:</label>
        <input type="time" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} required />

        <button type="submit">📌 تأكيد الحجز</button>
      </form>

      {zoomLink && (
        <div className="zoom-link">
          <h4>🎥 رابط الجلسة على Zoom:</h4>
          <a href={zoomLink} target="_blank" rel="noopener noreferrer">{zoomLink}</a>
        </div>
      )}
    </div>
  );
};

// ✅ التحقق من أن `teacher` تم تمريره بشكل صحيح وأنه يحتوي على القيم المطلوبة
BookingForm.propTypes = {
  teacher: PropTypes.shape({
    name: PropTypes.string.isRequired, // يجب أن يكون `name` نصًا ويجب أن يكون موجودًا
  }).isRequired,
};

export default BookingForm;
