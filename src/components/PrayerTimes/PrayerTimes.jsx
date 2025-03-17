import { useState, useEffect } from "react";
import "./PrayerTimes.css";

const PrayerTimes = () => {
  const [city, setCity] = useState("Cairo");
  const [country, setCountry] = useState("EG");
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(true);

  const prayerNames = {
    Fajr: "الفجر",
    Sunrise: "الشروق",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Sunset: "الغروب",
    Maghrib: "المغرب",
    Isha: "العشاء",
    Imsak: "الإمساك",
    Midnight: "منتصف الليل",
    Firstthird: "الثلث الأول من الليل",
    Lastthird: "الثلث الأخير من الليل",
  };

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=5`
        );
        const data = await response.json();
        setPrayerTimes(data.data.timings);
      } catch (error) {
        console.error("Error fetching prayer times:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
  }, [city, country]);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3 prayer-title">🕌 مواقيت الصلاة</h2>

      {/* اختيار المدينة */}
      <div className="mb-3 text-center">
        <label className="fw-bold">اختر المدينة:</label>
        <select
          className="form-select w-50 mx-auto"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setCountry(e.target.selectedOptions[0].dataset.country);
          }}
        >
          <option value="Cairo" data-country="EG">
            القاهرة - مصر
          </option>
          <option value="Mecca" data-country="SA">
            مكة المكرمة - السعودية
          </option>
          <option value="Medina" data-country="SA">
            المدينة المنورة - السعودية
          </option>
          <option value="Dubai" data-country="AE">
            دبي - الإمارات
          </option>
          <option value="Riyadh" data-country="SA">
            الرياض - السعودية
          </option>
        </select>
      </div>

      {/* عرض المواقيت */}
      {loading ? (
        <p className="text-center">⏳ جاري تحميل المواقيت...</p>
      ) : prayerTimes ? (
        <div className="table-responsive">
          <table className="table table-bordered text-center">
            <thead className="table-dark">
              <tr>
                <th>الصلاة</th>
                <th>الوقت</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(prayerTimes).map(([name, time]) => (
                <tr key={name}>
                  <td>{prayerNames[name] || name}</td>
                  <td>{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-danger">❌ حدث خطأ أثناء تحميل البيانات</p>
      )}
    </div>
  );
};

export default PrayerTimes;
