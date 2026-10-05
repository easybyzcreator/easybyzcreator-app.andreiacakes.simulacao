import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC3yZzjYuGAIfTn-hZFcumg0reN9bOkKO0",
  authDomain: "app-simulacao-andreiacake.firebaseapp.com",
  projectId: "app-simulacao-andreiacake",
  storageBucket: "app-simulacao-andreiacake.firebasestorage.app",
  messagingSenderId: "588587214041",
  appId: "1:588587214041:web:97028a3909135b7b84cac8",
  measurementId: "G-YL4PB57LQ1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export let analytics: any = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      try {
        analytics = getAnalytics(app);
      } catch (e) {
        console.warn("Analytics not initialized:", e);
      }
    }
  }).catch(() => {});
}

