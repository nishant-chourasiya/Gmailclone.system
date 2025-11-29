// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth,GoogleAuthProvider,onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAYUZ7KmxiSN_9RwB5NbFn0VjS0tTFSxpM",
  authDomain: "clonens.firebaseapp.com",
  projectId: "clonens",
  storageBucket: "clonens.firebasestorage.app",
  messagingSenderId: "831324902623",
  appId: "1:831324902623:web:248258f4cbb002a8eec56a",
  measurementId: "G-G2R3QZ2068"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();

