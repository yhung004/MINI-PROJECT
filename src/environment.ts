// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBAqZ0h4MvYlyu__ghHJJrDi3X4WIWwnoc",
  authDomain: "campus-lost-and-found-38d67.firebaseapp.com",
  projectId: "campus-lost-and-found-38d67",
  storageBucket: "campus-lost-and-found-38d67.firebasestorage.app",
  messagingSenderId: "330140134625",
  appId: "1:330140134625:web:f36ecfb00c2b901dae5ba0",
  measurementId: "G-H7L2ZRFQKE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);