// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import * as storage_1 from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBPXs7qqkCb2lYcWigvqpEGrq66-SeN8To",
  authDomain: "stprojectfirebase-b8a22.firebaseapp.com",
  databaseURL: "https://stprojectfirebase-b8a22-default-rtdb.firebaseio.com",
  projectId: "stprojectfirebase-b8a22",
  storageBucket: "stprojectfirebase-b8a22.appspot.com", // FIXED ✔️
  messagingSenderId: "16015798785",
  appId: "1:16015798785:web:058d47ee1e0801de3fc600",
  measurementId: "G-8CHL4TDVV7"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
const storage = storage_1.getStorage(app);
export { app, auth, db , storage };