import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, collection } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQf02Uu4wD1qWtZmGPhvnirC6TFjLDL4s",
  authDomain: "book-management-web-app-95868.firebaseapp.com",
  projectId: "book-management-web-app-95868",
  storageBucket: "book-management-web-app-95868.firebasestorage.app",
  messagingSenderId: "608086388184",
  appId: "1:608086388184:web:3e4dd69f04f7c14fcb56ad"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const booksCollection = collection(db, "books");
