import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, doc, getDoc, setDoc } from "firebase/firestore";
import products from "../data/products"; // The local array

// TODO: Replace this with your actual Firebase project config 
// (Go to Firebase Console -> Project Settings -> General -> Your apps -> Firebase SDK snippet -> Config)
const firebaseConfig = {
  apiKey: "AIzaSyCS3TxBj4hGJleUSdZRr9YdHNmi0IO9lTU",
  authDomain: "e-commerce-housekeeping.firebaseapp.com",
  projectId: "e-commerce-housekeeping",
  storageBucket: "e-commerce-housekeeping.firebasestorage.app",
  messagingSenderId: "1009723649382",
  appId: "1:1009723649382:web:4c576ffd540b4c49d5aca7",
  measurementId: "G-TXVSL7GJ9D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// === ONE-TIME SEED FUNCTION ===
// If you run this once, it will automatically push all your static products up to Firebase
export const seedDatabase = async () => {
    try {
        const prodCollection = collection(db, "products");
        const snapshot = await getDocs(prodCollection);
        
        // Only seed if empty to prevent duplicates
        if (snapshot.empty) {
            console.log("Seeding database with local products...");
            for (const prod of products) {
                // Use the prod string ID as the doc ID
                const docRef = doc(db, "products", prod.id.toString());
                await setDoc(docRef, prod);
            }
            console.log("Database seeded successfully!");
        }
    } catch (e) {
        console.error("Error seeding database: ", e);
    }
};

export { collection, getDocs, doc, getDoc };