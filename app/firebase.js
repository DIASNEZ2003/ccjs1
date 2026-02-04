// firebase.js
import { initializeApp } from "firebase/app";
import { get, getDatabase, ref, set } from "firebase/database";

// Replace with your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyB481Ca89Tqjaqok7gvgsylj_x7gh3IMSw",
  authDomain: "ccje-app.firebaseapp.com",
  databaseURL: "https://ccje-app-default-rtdb.firebaseio.com",
  projectId: "ccje-app",
  storageBucket: "ccje-app.firebasestorage.app",
  messagingSenderId: "309520194757",
  appId: "1:309520194757:web:908447b932dfc2022aa4ac",
  measurementId: "G-R3CQZS23MQ",
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);

// Save a new score
export const saveScore = (score) => {
  const timestamp = Date.now();
  set(ref(database, `scores/${timestamp}`), {
    score,
    timestamp,
  });
};

// Fetch all scores
export const getScores = async () => {
  try {
    const dbRef = ref(database, "scores");
    const snapshot = await get(dbRef);
    if (snapshot.exists()) {
      const data = snapshot.val();
      // Convert object to array
      return Object.values(data); // [{score, timestamp}, ...]
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching scores:", error);
    return [];
  }
};
