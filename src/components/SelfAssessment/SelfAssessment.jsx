import  { useState } from 'react';
import "./SelfAssessment.css";

const SelfAssessment = () => {
  const [checkedItems, setCheckedItems] = useState({
    morningAzkar: false,
    eveningAzkar: false,
    sleepAzkar: false,
    fajrPrayer: false,
    duhaPrayer: false,
    zuhrPrayer: false,
    asrPrayer: false,
    maghribPrayer: false,
    ishaPrayer: false,
    nawafilPrayer: false,
    goodDeeds: false,
    readQuran: false,
    tasbeeh: false,
  });

  const handleChange = (event) => {
    const { id, checked } = event.target;
    setCheckedItems((prevState) => ({
      ...prevState,
      [id]: checked,
    }));
  };

  const handleSubmit = () => {
    // هنا يمكنك إضافة أي منطق لتخزين البيانات أو إرسالها للخادم
    alert("تم حفظ البيانات!");
  };

  return (
    <div className="self-assessment">
      <h2 className='self-assessment-title'>حاسبوا أنفسكم</h2>
      <ul>
        {Object.keys(checkedItems).map((key) => (
          <li key={key}>
            <label>
              <input
                type="checkbox"
                id={key}
                checked={checkedItems[key]}
                onChange={handleChange}
              />
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
            </label>
          </li>
        ))}
      </ul>
      <button onClick={handleSubmit}>تأكيد</button>
    </div>
  );
};

export default SelfAssessment;
