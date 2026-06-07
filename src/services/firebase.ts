import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyByjyYnk0anSbE7X2-zS9VdqPE2qrTKKjw",
  authDomain: "gestor-tarefas-26402.firebaseapp.com",
  projectId: "gestor-tarefas-26402",
  storageBucket: "gestor-tarefas-26402.firebasestorage.app",
  messagingSenderId: "1073465988430",
  appId: "1:1073465988430:web:e0acebb887e689af287a1f",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
