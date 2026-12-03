import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Pertahankan identitas project dari konfigurasi Firebase yang sudah ada.
// API key Web bukan service-account/private key; berikan saat build melalui VITE_FIREBASE_API_KEY.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "zeevanna-digital-service.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "zeevanna-digital-service",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "zeevanna-digital-service.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "39278240980",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:39278240980:web:c51305627f4625cc124741",
};

const firebaseApp = firebaseConfig.apiKey
  ? (getApps().find((app) => app.name === "zeevanna-customer-auth") || initializeApp(firebaseConfig, "zeevanna-customer-auth"))
  : null;

export const auth = firebaseApp ? getAuth(firebaseApp) : null;
export {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  browserLocalPersistence,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
