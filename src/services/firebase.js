import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore }  from "firebase/firestore";

// Import the functions you need from the SDKs you need
//import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCIcvN1iwsRUGXkC1h6X2Z-ynP49Y9pvSY",
  authDomain: "mood-playlist-app-59e7b.firebaseapp.com",
  projectId: "mood-playlist-app-59e7b",
  storageBucket: "mood-playlist-app-59e7b.firebasestorage.app",
  messagingSenderId: "883352361782",
  appId: "1:883352361782:web:2b3b394397e90c4d723197"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function logOut() {
  await signOut(auth);
}