// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD20qfJOqn_o29sGNWxOYcDj-HUSDjLx0Y",
  authDomain: "finova-97fde.firebaseapp.com",
  databaseURL: "https://finova-97fde-default-rtdb.firebaseio.com",
  projectId: "finova-97fde",
  storageBucket: "finova-97fde.firebasestorage.app",
  messagingSenderId: "897842573932",
  appId: "1:897842573932:web:799d2e99117eecb375de49",
  measurementId: "G-QF6CXQCSNX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Optional default export
export default app;
