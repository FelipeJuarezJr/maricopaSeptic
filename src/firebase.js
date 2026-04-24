// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD9UQux9rnWVWt_78wOYmgceY3_XC0mDLo",
  authDomain: "maricopasepticinstall.firebaseapp.com",
  projectId: "maricopasepticinstall",
  storageBucket: "maricopasepticinstall.firebasestorage.app",
  messagingSenderId: "141961971608",
  appId: "1:141961971608:web:28ed21935f016471f98ded"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let analytics = null;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app);
    console.log("Firebase Analytics initialized");
  } catch (e) {
    console.warn("Firebase Analytics failed to initialize", e);
  }
}

export { app, analytics };
