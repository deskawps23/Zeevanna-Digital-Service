import { getApps, initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const env = import.meta?.env || {};

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || "GANTI_API_KEY_ASLI",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "deskawps-70537.firebaseapp.com",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "deskawps-70537",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "deskawps-70537.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "GANTI_SENDER_ID_ASLI",,
  appId: env.VITE_FIREBASE_APP_ID || "GANTI_APP_ID_ASLI",
};

const appName = "zeevanna-deskawps-70537";
export const firebaseApp = firebaseConfig.apiKey
  ? (getApps().find((app) => app.name === appName) || initializeApp(firebaseConfig, appName))
  : null;

export const auth = firebaseApp ? getAuth(firebaseApp) : null;
export const db = firebaseApp ? getFirestore(firebaseApp) : null;

export {
  createUserWithEmailAndPassword,
  getIdTokenResult,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  browserLocalPersistence,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
