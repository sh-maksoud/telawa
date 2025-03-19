// // استيراد Firebase
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getAuth } from "firebase/auth";

// // إعدادات Firebase (استبدلها بمعلومات مشروعك من Firebase Console)
// const firebaseConfig = {
//   apiKey: "0A4P3xpiryMs9DNE5wXa",
//   authDomain: "0A4P3xpiryMs9DNE5wXa.firebaseapp.com",
//   projectId: "0A4P3xpiryMs9DNE5wXa",
//   storageBucket: "0A4P3xpiryMs9DNE5wXa.appspot.com",
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
//   appId: "0A4P3xpiryMs9DNE5wXa"
// };

// // تهيئة Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);
// const auth = getAuth(app);

// export { db, auth };




import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "0A4P3xpiryMs9DNE5wXa",
  authDomain: "telawa-564d0.firebaseapp.com",
  projectId: "telawa-564d0",
  storageBucket: "telawa-564d0.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "0A4P3xpiryMs9DNE5wXa",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
