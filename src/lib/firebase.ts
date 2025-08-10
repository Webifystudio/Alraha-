// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyA0IictikGqP_Bv3RP9q0G1fEpcsArajTg",
    authDomain: "al-raha-7d0dc.firebaseapp.com",
    projectId: "al-raha-7d0dc",
    storageBucket: "al-raha-7d0dc.appspot.com",
    messagingSenderId: "454196152720",
    appId: "1:454196152720:web:436b1531bd247ad7c90b15",
    measurementId: "G-RRVV1JM0Q7"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
