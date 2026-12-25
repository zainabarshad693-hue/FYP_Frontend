// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDAgV4beZKxgGZ1NcQO-AO011X0ZsRhyeA",
  authDomain: "test-project-dd01f.firebaseapp.com",
  projectId: "test-project-dd01f",
  storageBucket: "test-project-dd01f.firebasestorage.app",
  messagingSenderId: "441107945149",
  appId: "1:441107945149:web:483402245511ffa59e09d4",
  measurementId: "G-Y51FLHQDVJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);