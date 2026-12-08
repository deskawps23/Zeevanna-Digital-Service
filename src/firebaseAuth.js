import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBs8QyrgDQoABc5k91-kIAY1JU09q3PFV0",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "deskawps-70537.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "deskawps-70537",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "deskawps-70537.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "792091120975",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:792091120975:web:fe3a0f5674253f300be13a",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-EKNG18YEHP"
};

const appName = "deskawps-70537";
export const firebaseApp = firebaseConfig.apiKey
  ? (getApps().find((app) => app.name === appName) || initializeApp(firebaseConfig, appName))
  : null;

export const auth = firebaseApp ? getAuth(firebaseApp) : null;
export const db = firebaseApp ? getFirestore(firebaseApp) : null;

export {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut
};
