import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyARxKqUACc13Mc9gnC7U0rS5yi7IJqJkh8",
  authDomain: "practice-005-a0768.firebaseapp.com",
  projectId: "practice-005-a0768",
  storageBucket: "practice-005-a0768.appspot.com",
  messagingSenderId: "222357174063",
  appId: "1:222357174063:web:0ed4bb01a7a71f3713d3da"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = getApps().length
  ? getAuth(app)
  : initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });

const db = getFirestore(app);

export { auth, db };