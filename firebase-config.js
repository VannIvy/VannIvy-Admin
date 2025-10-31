// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDa-VCslvjKoSG6nKAc6Uv3Aw1KdSqGrZI",
    authDomain: "vannivy-608b2.firebaseapp.com",
    projectId: "vannivy-608b2",
    storageBucket: "vannivy-608b2.firebasestorage.app",
    messagingSenderId: "705646393229",
    appId: "1:705646393229:web:581e834a95ae970577efc4",
    measurementId: "G-3W7Q7PZYVH"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };