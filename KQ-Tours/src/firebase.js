import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBm7GH1IqoozPed79_iQJgmdmSTArPaEEg",
  authDomain: "kqtours.firebaseapp.com",
  projectId: "kqtours",
  storageBucket: "kqtours.firebasestorage.app",
  messagingSenderId: "169596611382",
  appId: "1:169596611382:web:6e0762c10c07e2a31e6197",
  measurementId: "G-KCR2TN2BN0",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
