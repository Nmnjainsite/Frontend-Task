// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase config (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyBfnsidUSoQv4HDwMzZ6ZV3ewFAC111jtU",
  authDomain: "frontend--task.firebaseapp.com",
  projectId: "frontend--task",
  storageBucket: "frontend--task.firebasestorage.app",
  messagingSenderId: "55681823529",
  appId: "1:55681823529:web:5c673e631a31aa8e6b7d38",
  measurementId: "G-96CF70J0JS",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth (this is what you'll use in your app)
export const auth = getAuth(app);
