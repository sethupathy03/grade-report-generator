import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// User's Firebase Project Configuration
export const defaultFirebaseConfig = {
  apiKey: "AIzaSyC7Y_N0c5CXLqemaN8AsrK2X58jQcraZ40",
  authDomain: "grade-report-generator-a5928.firebaseapp.com",
  projectId: "grade-report-generator-a5928",
  storageBucket: "grade-report-generator-a5928.firebasestorage.app",
  messagingSenderId: "1029413808932",
  appId: "1:1029413808932:web:eaa895e0198a563b0461b1",
};

// Helper to get configuration from Vite env, localStorage, or defaults
export function getFirebaseConfig() {
  const envConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || defaultFirebaseConfig.apiKey,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || defaultFirebaseConfig.authDomain,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || defaultFirebaseConfig.projectId,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || defaultFirebaseConfig.storageBucket,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || defaultFirebaseConfig.messagingSenderId,
    appId: import.meta.env.VITE_FIREBASE_APP_ID || defaultFirebaseConfig.appId,
  };

  // Check localStorage for runtime overrides
  try {
    const localSaved = localStorage.getItem("firebase_custom_config");
    if (localSaved) {
      const parsed = JSON.parse(localSaved);
      if (parsed.apiKey && parsed.projectId) {
        return { config: parsed, source: "localStorage" };
      }
    }
  } catch (err) {
    console.error("Failed to parse saved Firebase config from localStorage", err);
  }

  return { config: envConfig, source: "project_config" };
}

const { config: activeConfig, source: configSource } = getFirebaseConfig();

export const isFirebaseConfigured = Boolean(
  activeConfig.apiKey &&
  activeConfig.projectId &&
  !activeConfig.apiKey.includes("your_api_key")
);

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(activeConfig) : getApp();

// Initialize Firebase Authentication
const auth = getAuth(app);

// Initialize Cloud Firestore Database
const db = getFirestore(app);

// Configure Google Auth Provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

console.log(`[Firebase] Initialized with project "${activeConfig.projectId}" (${configSource})`);

export { app, auth, db, googleProvider, configSource };
