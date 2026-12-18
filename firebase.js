// Firebase setup: paste your project's web app configuration below.
// If the configuration is empty, the website runs in local demo mode using this browser's localStorage.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyBvuAe2_LEZw6PthZG8XL-EUkHiZuSrb5s",
    authDomain: "women-empowerment-1f41a.firebaseapp.com",
    projectId: "women-empowerment-1f41a",
    storageBucket: "women-empowerment-1f41a.firebasestorage.app",
    messagingSenderId: "988591826630",
    appId: "1:988591826630:web:8419ce7817baa4698899c7",
    measurementId: "G-66789YCQ6Q"
};
const configured = firebaseConfig.apiKey !== "YOUR_API_KEY" && firebaseConfig.projectId !== "YOUR_PROJECT_ID";
let auth, db, storage;
if (configured) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app); db = getFirestore(app); storage = getStorage(app);
}
export const firebaseReady = configured;
export { auth, db, storage, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, doc, setDoc, getDoc, collection, addDoc, getDocs, query, orderBy, serverTimestamp, ref, uploadBytes, getDownloadURL };
