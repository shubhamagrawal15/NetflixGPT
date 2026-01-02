// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC9y0Oh-AtBRs_H8R90MIazElWVacqlFl8",
  authDomain: "netflixgpt-bbf57.firebaseapp.com",
  projectId: "netflixgpt-bbf57",
  storageBucket: "netflixgpt-bbf57.firebasestorage.app",
  messagingSenderId: "263917460112",
  appId: "1:263917460112:web:e24ac8920e2493d78a5615",
  measurementId: "G-W9NG8EBY0J",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
