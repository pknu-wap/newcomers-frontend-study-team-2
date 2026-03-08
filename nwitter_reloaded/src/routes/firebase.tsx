import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCkD2IupY91dGpoXLm-6E-D1f9FVjt7G9s",
  authDomain: "nwitter-reloaded-6aec5.firebaseapp.com",
  projectId: "nwitter-reloaded-6aec5",
  storageBucket: "nwitter-reloaded-6aec5.firebasestorage.app",
  messagingSenderId: "173944517278",
  appId: "1:173944517278:web:72528a38d7bdb417c5418f",
  measurementId: "G-SM0FV49EGB"
};


const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

export const auth = getAuth(app);


