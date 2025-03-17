import { useState } from "react";
import TeacherCard from "./TeacherCard";
import BookingForm from "./BookingForm";
import "./BookingPage.css";

const teachers = [
  { id: 1, name: "الشيخ أحمد", experience: "10 سنوات", rating: 4.8 },
  { id: 2, name: "الشيخ محمد", experience: "8 سنوات", rating: 4.5 },
  { id: 3, name: "الشيخ علي", experience: "12 سنة", rating: 4.9 },
];

const BookingPage = () => {
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  return (
    <div className="booking-container">
      <h2 className="booking-title">📖 حجز تحفيظ قرآن أونلاين</h2>
      <div className="teachers-list">
        {teachers.map((teacher) => (
          <TeacherCard key={teacher.id} teacher={teacher} onSelect={setSelectedTeacher} />
        ))}
      </div>
      {selectedTeacher && <BookingForm teacher={selectedTeacher} />}
    </div>
  );
};

export default BookingPage;
