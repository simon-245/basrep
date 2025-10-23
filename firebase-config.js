// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

// ⚙️ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBCLnh1dz7CE88NX1uVYSd5s9ys_XqP69Q",
  authDomain: "bask-c4d55.firebaseapp.com",
  databaseURL: "https://bask-c4d55-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "bask-c4d55",
  storageBucket: "bask-c4d55.appspot.com",
  messagingSenderId: "771154119955",
  appId: "1:771154119955:web:5355307fdaa296cfea1ee6",
  measurementId: "G-GM3D60WK79"
};

// 🚀 Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };
