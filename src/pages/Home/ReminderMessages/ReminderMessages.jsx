import { useState, useEffect } from "react";
import "./ReminderMessages.css";

const messages = [
  "سبحان الله وبحمده، سبحان الله العظيم",
  "استغفر الله العظيم وأتوب إليه",
  "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",
  "اللهم صلِّ وسلم على نبينا محمد",
  "لا حول ولا قوة إلا بالله",
  "اللهم إنك عفو تحب العفو فاعفُ عني",
  "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم",
  "أعوذ بكلمات الله التامات من شر ما خلق",
];

const ReminderMessages = () => {
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 5000); // تغيير الرسالة كل 5 ثوانٍ

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="reminder-container">
      <p className="reminder-text">{messages[currentMessage]}</p>
    </div>
  );
};

export default ReminderMessages;
