// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; 

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDjuFiCBOSluDBGxePMWl4SIqbF5niDijk",
  authDomain: "fit5032-lab7-penghui-wang.firebaseapp.com",
  projectId: "fit5032-lab7-penghui-wang",
  storageBucket: "fit5032-lab7-penghui-wang.appspot.com", // Corrected the domain to .appspot.com as per standard
  messagingSenderId: "504676350126",
  appId: "1:504676350126:web:f1085b01fa9ea5ebde153f"
};

// Initialize Firebase
initializeApp(firebaseConfig); 

// Initialize Firestore and export it for use in other parts of your app
const db = getFirestore(); 
export default db; 