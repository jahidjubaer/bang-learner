// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgeoI1AGvoxCOxY4nd4E1swg3-NetEmyM",
  authDomain: "bang-learner.firebaseapp.com",
  projectId: "bang-learner",
  storageBucket: "bang-learner.firebasestorage.app",
  messagingSenderId: "284582481651",
  appId: "1:284582481651:web:0a7de94a06c1318a897186",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
