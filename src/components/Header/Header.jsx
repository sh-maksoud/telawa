

// import { motion } from "framer-motion";

// const Header = () => {
//   return (
//     <motion.header 
//       className="header-container text-center py-4 bg-gray-100 shadow-md"
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//     >
//       <h1 className="text-2xl font-bold text-gray-800">
//         🌿 صدقة جارية لروح المغفور له بإذن الله:  
//         <span className="text-blue-600"> الأستاذ عبد المقصود محمد رشاد </span>  
//       </h1>
//       <p className="text-gray-600 italic">نسأل الله أن يجعلها في ميزان حسناته 🤲</p>
//     </motion.header>
//   );
// };

// export default Header;



// import { motion } from "framer-motion";

// const Header = () => {
//   return (
//     <motion.header 
//       className="header-container text-center py-4 bg-gray-100 shadow-md"
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//     >
//       <h1 className="text-2xl font-bold text-gray-800">
//         🌿 صدقة جارية لروح المغفور له بإذن الله:  
//         <span className="text-blue-600"> الأستاذ عبد المقصود محمد رشاد </span>  
//       </h1>
//       <p className="text-gray-600 italic">نسأل الله أن يجعلها في ميزان حسناته 🤲</p>
//     </motion.header>
//   );
// };

// export default Header;





// import { motion } from "framer-motion";

// const Header = () => {
//   return (
//     <motion.header 
//       className="header-container text-center py-4 bg-gray-100 shadow-md"
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//     >
//       <h1 className="text-2xl font-bold text-gray-800">
//         🌿 صدقة جارية لروح المغفور له بإذن الله:  
//         <span className="text-blue-600"> الأستاذ عبد المقصود محمد رشاد </span>  
//       </h1>
//       <p className="text-gray-600 italic">نسأل الله أن يجعلها في ميزان حسناته 🤲</p>
//     </motion.header>
//   );
// };

// export default Header;



// const Header = () => {
//   return (
//     <header className="header-container text-center py-4 bg-gray-100 shadow-md">
//       <h1 className="text-2xl font-bold text-gray-800">
//         🌿 صدقة جارية لروح المغفور له بإذن الله:
//         <span className="text-blue-600 name"> الأستاذ عبد المقصود محمد رشاد </span>
//       </h1>
//       <p className="text-gray-600 italic">نسأل الله أن يجعلها في ميزان حسناته 🤲</p>
//     </header>
//   );
// };

// export default Header;


import "./Header.css";

const Header = () => {
  return (
    <header className="header-container">
      <h1>
        🌿 صدقة جارية لروح المغفور له بإذن الله:
        <span className="name"> الأستاذ عبد المقصود محمد رشاد </span>
      </h1>
      <p>نسأل الله أن يجعلها في ميزان حسناته 🤲</p>
    </header>
  );
};

export default Header;
