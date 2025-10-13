import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "API_KEY_AICI",
  authDomain: "contahub.firebaseapp.com",
  projectId: "contahub",
  storageBucket: "contahub.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);