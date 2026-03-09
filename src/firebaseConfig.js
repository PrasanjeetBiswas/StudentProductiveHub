import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider,RecaptchaVerifier,TwitterAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDcUq_NHAAk8PH68-iUZdxdM-n25r6-ubg",
  authDomain: "productivehub-ec78c.firebaseapp.com",
  projectId: "productivehub-ec78c",
  storageBucket: "productivehub-ec78c.firebasestorage.app",
  messagingSenderId: "576843223997",
  appId: "1:576843223997:web:16479214486e8c6664b8d4",
  measurementId: "G-388RSWCBKL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();


// Export Recaptcha function
export const setupRecaptcha = () => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      { size: "invisible" }
    );
  }
};

export const twitterProvider = new TwitterAuthProvider();
