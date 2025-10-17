// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDDsPM7ikBH85samZY2Gfoy-8XR-wCHQTQ",
  authDomain: "simple-auth-4.firebaseapp.com",
  projectId: "simple-auth-4",
  storageBucket: "simple-auth-4.firebasestorage.app",
  messagingSenderId: "852325270135",
  appId: "1:852325270135:web:487f5228094a4e38b9bc72"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app);