import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAxHJnWTRhJlHDd6lHSuLdhSCkkUROjYlI",
  authDomain: "react-email-948e3.firebaseapp.com",
  projectId: "react-email-948e3",
  storageBucket: "react-email-948e3.firebasestorage.app",
  messagingSenderId: "817210745878",
  appId: "1:817210745878:web:85249c33e402b1875a4137"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)