import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBSkqMkQRErAwMpBsOSQnSAmb-9-KJVsaU",
    authDomain: "saylani-ai-hackathon-feb2026.firebaseapp.com",
    projectId: "saylani-ai-hackathon-feb2026",
    storageBucket: "saylani-ai-hackathon-feb2026.firebasestorage.app",
    messagingSenderId: "923614490200",
    appId: "1:923614490200:web:fd034cf4461a1f15c3242d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
export { app };