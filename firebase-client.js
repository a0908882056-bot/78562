import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, query, where, orderBy, limit, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const app = initializeApp(window.FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app);
const google = new GoogleAuthProvider();
const authReady = new Promise(resolve => { const off=onAuthStateChanged(auth, user=>{off();resolve(user)}); });
window.FirebaseBackend = {
  auth, db, google, authReady, signIn: () => signInWithPopup(auth, google), signOut: () => signOut(auth), onAuthStateChanged,
  collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, query, where, orderBy, limit, serverTimestamp
};
window.firebaseReadyResolve(window.FirebaseBackend);
