// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQaDyhQIrtQ8h3vVUlOj8c7_o2OKthiOU",
  authDomain: "ai-model-a6edd.firebaseapp.com",
  projectId: "ai-model-a6edd",
  storageBucket: "ai-model-a6edd.firebasestorage.app",
  messagingSenderId: "659676265564",
  appId: "1:659676265564:web:c56dfdeff51f87e499fa99"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;