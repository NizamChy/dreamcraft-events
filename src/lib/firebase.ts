import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";

// These values are public by design: every visitor's browser receives them.
// Kept in the code so that a build can never go out without them.
const app = initializeApp({
  apiKey: "AIzaSyDcejrojhyjgU9kdQ2C6QwkFbP3ryhz0is",
  authDomain: "event-management-850ca.firebaseapp.com",
  projectId: "event-management-850ca",
  storageBucket: "event-management-850ca.appspot.com",
  messagingSenderId: "210526354952",
  appId: "1:210526354952:web:a70d7cbf05e8f853641bbd",
});

export const auth = getAuth(app);

// Local testing without real accounts: `firebase emulators:start --only auth`.
if (import.meta.env.DEV && import.meta.env.VITE_AUTH_EMULATOR) {
  connectAuthEmulator(auth, import.meta.env.VITE_AUTH_EMULATOR, { disableWarnings: true });
}
