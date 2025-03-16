// import { useState } from "react";
// import "./Sebha.css"; 

// const Sebha = () => {
//   const [count, setCount] = useState(0);

//   // زيادة العدد عند الضغط
//   const handleClick = () => {
//     setCount(count + 1);
//   };

//   const resetCounter = () => {
//     setCount(0);
//   };

//   return (
//     <div className="sebha-container">
//       <h1 className="fw-bold text-primary">📿 السبحة الإلكترونية</h1>
//       <p className="text-muted">اضغط على السبحة للعد</p>

//       {/* السبحة الدائرية */}
//       <div className="sebha" onClick={handleClick}>
//         {/* الحلقة الداخلية */}
//         <div className="inner-circle">
//           <div className="counter">{count}</div>
//         </div>

//         {/* الخرزات */}
//         {[...Array(33)].map((_, index) => {
//           const angle = (index / 33) * 360;
//           return (
//             <div
//               key={index}
//               className={`bead ${index < count % 33 ? "active" : ""}`}
//               style={{
//                 transform: `rotate(${angle}deg) translate(90px) rotate(-${angle}deg)`,
//               }}
//             ></div>
//           );
//         })}
//       </div>

//       {/* زر إعادة التصفير */}
//       <button className="btn btn-danger mt-3" onClick={resetCounter}>
//         🔄 إعادة التصفير
//       </button>
//     </div>
//   );
// };

// export default Sebha;







import { useState, useEffect } from "react";
import "./Sebha.css"; 

const Sebha = () => {
  const [count, setCount] = useState(0);

  // حفظ الصفحة في localStorage عند تحميلها
  useEffect(() => {
    localStorage.setItem("lastViewed", window.location.pathname);
  }, []);

  // زيادة العدد عند الضغط
  const handleClick = () => {
    setCount(count + 1);
  };

  const resetCounter = () => {
    setCount(0);
  };

  return (
    <div className="sebha-container">
      <h1 className="fw-bold text-primary">📿 السبحة الإلكترونية</h1>
      <p className="text-muted">اضغط على السبحة للعد</p>

      {/* السبحة الدائرية */}
      <div className="sebha" onClick={handleClick}>
        {/* الحلقة الداخلية */}
        <div className="inner-circle">
          <div className="counter">{count}</div>
        </div>

        {/* الخرزات */}
        {[...Array(33)].map((_, index) => {
          const angle = (index / 33) * 360;
          return (
            <div
              key={index}
              className={`bead ${index < count % 33 ? "active" : ""}`}
              style={{
                transform: `rotate(${angle}deg) translate(90px) rotate(-${angle}deg)`,
              }}
            ></div>
          );
        })}
      </div>

      {/* زر إعادة التصفير */}
      <button className="btn btn-danger mt-3" onClick={resetCounter}>
        🔄 إعادة التصفير
      </button>
    </div>
  );
};

export default Sebha;
