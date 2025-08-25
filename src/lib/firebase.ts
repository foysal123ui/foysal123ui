// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "firebase--bxv8v",
  "appId": "1:859524500623:web:c50f566c0b3662de56f4fa",
  "storageBucket": "firebase--bxv8v.appspot.com",
  "apiKey": "AIzaSyBxSrY9hrzHBbdNCQGY14z_7aZI65glKKs",
  "authDomain": "fir-bxv8v.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "859524500623",
  "databaseURL": "https://firebase--bxv8v-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);
