import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  where
} from "firebase/firestore";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDmqnJGlXFMuBfy54yBozShSa7e8tOOIEg",
  authDomain: "batu-tech-club.firebaseapp.com",
  projectId: "batu-tech-club",
  storageBucket: "batu-tech-club.firebasestorage.app",
  messagingSenderId: "82492509077",
  appId: "1:82492509077:web:4861d5150957db8bc8049c",
  measurementId: "G-HXX5KQSW7J"
};

const SESSION_KEY = "batu_session_user";

let db = null;
let auth = null;

export function isFirebaseConfigured() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY");
}

if (isFirebaseConfigured()) {
  try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
  } catch (err) {
    console.warn("Firebase initialization warning:", err.message);
  }
}

/* ---------- LocalStorage Session & Demo Helpers ---------- */
function readLocalList(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function writeLocalList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

export function getStoredSessionUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setStoredSessionUser(user) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
  window.dispatchEvent(new CustomEvent("batu-auth-changed", { detail: user }));
}

/* ---------- Firestore: Event Registrations ---------- */
export async function saveRegistration(record) {
  const entry = {
    ...record,
    email: record.email.trim().toLowerCase(),
    createdAt: new Date().toISOString()
  };

  if (db) {
    await addDoc(collection(db, "registrations"), entry);

    if (auth && entry.studentId && entry.studentId.length >= 6) {
      try {
        await createUserWithEmailAndPassword(auth, entry.email, entry.studentId);
      } catch (authErr) {
        console.info("Firebase Auth sync skipped:", authErr.code || authErr.message);
      }
    }

    return { mode: "firebase", entry };
  }

  const list = readLocalList("batu_registrations");
  list.unshift(entry);
  writeLocalList("batu_registrations", list);
  return { mode: "demo", entry };
}

export async function fetchRegistrations(limitCount = 5) {
  if (db) {
    const q = query(
      collection(db, "registrations"),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => doc.data());
  }
  return readLocalList("batu_registrations").slice(0, limitCount);
}

/* ---------- Firestore: Contact Messages ---------- */
export async function saveContactMessage(record) {
  const entry = {
    ...record,
    createdAt: new Date().toISOString()
  };

  if (db) {
    await addDoc(collection(db, "contacts"), entry);
    return { mode: "firebase", entry };
  }

  const list = readLocalList("batu_contacts");
  list.unshift(entry);
  writeLocalList("batu_contacts", list);
  return { mode: "demo", entry };
}

/* ---------- Member Authentication (Email + Student ID as Password) ---------- */
export async function loginWithEmail(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  if (auth) {
    try {
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      const userObj = { email: cred.user.email, source: "firebase-auth" };
      setStoredSessionUser(userObj);
      return { mode: "firebase", user: userObj };
    } catch (authErr) {
      console.info("Falling back to Firestore registration lookup:", authErr.code || authErr.message);
    }
  }

  if (db) {
    const q = query(collection(db, "registrations"), where("email", "==", cleanEmail));
    const snapshot = await getDocs(q);

    const matchedDoc = snapshot.docs.find(
      (doc) => String(doc.data().studentId || "").trim() === cleanPassword
    );

    if (!matchedDoc) {
      throw new Error("Invalid email or Student ID. Make sure you registered first.");
    }

    const data = matchedDoc.data();
    const userObj = {
      email: data.email,
      fullName: data.fullName,
      studentId: data.studentId,
      source: "firestore"
    };
    setStoredSessionUser(userObj);
    return { mode: "firestore", user: userObj };
  }

  const localRegs = readLocalList("batu_registrations");
  const found = localRegs.find(
    (r) =>
      String(r.email || "").toLowerCase() === cleanEmail &&
      String(r.studentId || "").trim() === cleanPassword
  );

  if (!found) {
    throw new Error("Invalid email or Student ID.");
  }

  const userObj = { email: found.email, fullName: found.fullName, source: "demo" };
  setStoredSessionUser(userObj);
  return { mode: "demo", user: userObj };
}

export async function logoutUser() {
  if (auth && auth.currentUser) {
    try {
      await signOut(auth);
    } catch {
      // Ignore if Auth is not enabled
    }
  }
  setStoredSessionUser(null);
}

export function subscribeToAuth(callback) {
  callback(getStoredSessionUser());

  const handleCustom = (e) => callback(e.detail);
  window.addEventListener("batu-auth-changed", handleCustom);

  let unsubFirebase = () => {};
  if (auth) {
    unsubFirebase = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser && fbUser.email) {
        const userObj = { email: fbUser.email, source: "firebase-auth" };
        localStorage.setItem(SESSION_KEY, JSON.stringify(userObj));
        callback(userObj);
      } else {
        callback(getStoredSessionUser());
      }
    });
  }

  return () => {
    window.removeEventListener("batu-auth-changed", handleCustom);
    unsubFirebase();
  };
}
