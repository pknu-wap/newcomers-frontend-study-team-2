
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB1Srh1IcFYmkub3sw3-Dg3LiyMEbbj8dM",
  authDomain: "nwitter-reloaded-67d36.firebaseapp.com",
  projectId: "nwitter-reloaded-67d36",
  storageBucket: "nwitter-reloaded-67d36.firebasestorage.app",
  messagingSenderId: "375402931175",
  appId: "1:375402931175:web:d26142dc7150952e0cd342"
};

const app = initializeApp(firebaseConfig);
export const auth= getAuth(app);