import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBWoYnc7PLCEO7A0BKsac-KY7WSDMxLDk4",
  authDomain: "family-tree-4e2df.firebaseapp.com",
  projectId: "family-tree-4e2df",
  storageBucket: "family-tree-4e2df.firebasestorage.app",
  messagingSenderId: "622219599339",
  appId: "1:622219599339:web:5d856bb1087c453feb4dae"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);