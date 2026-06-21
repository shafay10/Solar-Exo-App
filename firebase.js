import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDfxZQediTqU1WknugE88zPxe2y1kg7ano",
  authDomain: "summermenuapp.firebaseapp.com",
  projectId: "summermenuapp",
  storageBucket: "summermenuapp.firebasestorage.app",
  messagingSenderId: "765523893606",
  appId: "1:765523893606:web:da545a9bd4c9810f867ca7",
  measurementId: "G-2X76PBM89W"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);