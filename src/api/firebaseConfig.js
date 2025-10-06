// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBfZnGwkG2i-YDmJuud2K6p4L5nkgVbN88",
  authDomain: "recetas-977f8.firebaseapp.com",
  databaseURL: "https://recetas-977f8-default-rtdb.firebaseio.com",
  projectId: "recetas-977f8",
  storageBucket: "recetas-977f8.firebasestorage.app",
  messagingSenderId: "688023906235",
  appId: "1:688023906235:web:3eacaa5b43183ac19d069e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);