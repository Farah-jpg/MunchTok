// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAn7qeWv2YTmBQvxMvr3GVeEdBll9_TL_Q",
  authDomain: "munchfri.firebaseapp.com",
  projectId: "munchfri",
  storageBucket: "munchfri.firebasestorage.app",
  messagingSenderId: "69048902494",
  appId: "1:69048902494:web:9374d4dd497227c4a4e5cf",
  measurementId: "G-KJ8JQKT861"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
