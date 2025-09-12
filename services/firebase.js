import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCVkjRD7S3gNfoTDu-M1LeUaQYjBV16baA",
  authDomain: "api-node-d4b05.firebaseapp.com",
  projectId: "api-node-d4b05",
  storageBucket: "api-node-d4b05.appspot.com",
  messagingSenderId: "227367365326",
  appId: "1:227367365326:web:xxxxxxxx"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
