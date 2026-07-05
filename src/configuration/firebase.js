import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDUflFt-hAVpomDqbOgx2ZmrHtSu43amG8",
  authDomain: "contactapp-f2e9f.firebaseapp.com",
  projectId: "contactapp-f2e9f",
  storageBucket: "contactapp-f2e9f.firebasestorage.app",
  messagingSenderId: "343541883384",
  appId: "1:343541883384:web:1ae3dae019b343561ab60d",
  measurementId: "G-L6PC0XQLGW"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app)

