import PropTypes from "prop-types"; 
import "./BookingPage.css";

const TeacherCard = ({ teacher, onSelect }) => {
  return (
    <div className="teacher-card">
      <h3>{teacher.name}</h3>
      <p>📖 الخبرة: {teacher.experience}</p>
      <p>⭐ التقييم: {teacher.rating}</p>
      <button onClick={() => onSelect(teacher)}>اختر المعلم</button>
    </div>
  );
};

// ✅ التحقق من أن `teacher` و `onSelect` يتم تمريرهما بشكل صحيح
TeacherCard.propTypes = {
  teacher: PropTypes.shape({
    name: PropTypes.string.isRequired, // ✅ يجب أن يكون `name` نصًا ومطلوبًا
    experience: PropTypes.string.isRequired, // ✅ يجب أن يكون `experience` نصًا ومطلوبًا
    rating: PropTypes.number.isRequired, // ✅ يجب أن يكون `rating` رقمًا ومطلوبًا
  }).isRequired,
  onSelect: PropTypes.func.isRequired, // ✅ يجب أن تكون `onSelect` دالة ومطلوبة
};

export default TeacherCard;
