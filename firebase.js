import { initializeApp } from "firebase/app";
import { getAuth, signOut } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBUv1Rj7p1vBl0gq75XC7NZeJF0--3fKRk",
  authDomain: "portal-rt-cilosari.firebaseapp.com",
  projectId: "portal-rt-cilosari",
  storageBucket: "portal-rt-cilosari.firebasestorage.app",
  messagingSenderId: "712412960541",
  appId: "1:712412960541:web:0fc4127020022bc76ab3f4",
  measurementId: "G-0LRWM5CE1Z",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function ambilRoleUser(uid) {
  const snap = await getDoc(doc(db, "profiles", uid));
  return snap.exists() ? snap.data().role || "WARGA" : "WARGA";
}

export async function keluarAkun() {
  await signOut(auth);
  alert("👋 Anda telah logout.");
  window.location.href = "/login";
}
