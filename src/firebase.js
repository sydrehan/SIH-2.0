// Firebase configuration for Disaster Preparedness Portal
// This file initializes Firebase Realtime Database
// Currently using mock data, but structured for easy Firebase integration

import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Firebase configuration object
// TODO: Add your Firebase project configuration here
const firebaseConfig = {
  // apiKey: "YOUR_API_KEY",
  // authDomain: "YOUR_AUTH_DOMAIN",
  // projectId: "YOUR_PROJECT_ID",
  // storageBucket: "YOUR_STORAGE_BUCKET",
  // messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  // appId: "YOUR_APP_ID",
  databaseURL: "https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase
// Uncomment when ready to connect to Firebase
// const app = initializeApp(firebaseConfig);

// Initialize Firebase services
// Uncomment when ready to use Firebase
// export const database = getDatabase(app);
// export const auth = getAuth(app);
// export const storage = getStorage(app);

// For now, export null to maintain consistent API
export const database = null;
export const auth = null;
export const storage = null;

export default firebaseConfig;
