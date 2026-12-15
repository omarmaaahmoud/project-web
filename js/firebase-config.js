/* ==========================================================================
   Firebase Configuration & Data Service
   Connected to Firebase project: batu-tech-club
   - Registrations & Contacts are stored in Cloud Firestore.
   - Member Login checks Firebase Auth and matches registered Student ID
     from Cloud Firestore `registrations` (or localStorage in Demo Mode).
   ========================================================================== */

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

function isFirebaseConfigured() {
  return (
    typeof firebase !== "undefined" &&
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== "YOUR_API_KEY"
  );
}

if (isFirebaseConfigured()) {
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = firebase.auth();
  } catch (err) {
    console.warn("Firebase initialization warning:", err.message);
  }
}

/* ---------- Helper: LocalStorage Demo & Session Helpers ---------- */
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

function getStoredSessionUser() {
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
async function saveRegistration(record) {
  const entry = {
    ...record,
    email: record.email.trim().toLowerCase(),
    createdAt: new Date().toISOString()
  };

  if (db) {
    await db.collection("registrations").add(entry);

    // If Firebase Email/Password Auth is enabled, also create the login account
    // using the Student ID as the password. Ignore if Auth is not enabled yet.
    if (auth && entry.studentId && entry.studentId.length >= 6) {
      try {
        await auth.createUserWithEmailAndPassword(entry.email, entry.studentId);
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

async function fetchRegistrations(limitCount = 5) {
  if (db) {
    const snapshot = await db
      .collection("registrations")
      .orderBy("createdAt", "desc")
      .limit(limitCount)
      .get();
    return snapshot.docs.map((doc) => doc.data());
  }
  return readLocalList("batu_registrations").slice(0, limitCount);
}

/* ---------- Firestore: Contact Messages ---------- */
async function saveContactMessage(record) {
  const entry = {
    ...record,
    createdAt: new Date().toISOString()
  };

  if (db) {
    await db.collection("contacts").add(entry);
    return { mode: "firebase", entry };
  }

  const list = readLocalList("batu_contacts");
  list.unshift(entry);
  writeLocalList("batu_contacts", list);
  return { mode: "demo", entry };
}

/* ---------- Member Authentication (Email + Student ID as Password) ---------- */
async function loginWithEmail(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  // 1) Try Firebase Authentication first (if enabled in Firebase Console)
  if (auth) {
    try {
      const cred = await auth.signInWithEmailAndPassword(cleanEmail, cleanPassword);
      const userObj = { email: cred.user.email, source: "firebase-auth" };
      setStoredSessionUser(userObj);
      return { mode: "firebase", user: userObj };
    } catch (authErr) {
      // Fall through to verify against Firestore `registrations`
      console.info("Falling back to Firestore registration lookup:", authErr.code || authErr.message);
    }
  }

  // 2) Verify email + Student ID directly against Cloud Firestore `registrations`
  if (db) {
    const snapshot = await db
      .collection("registrations")
      .where("email", "==", cleanEmail)
      .get();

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

  // 3) Local Demo Mode fallback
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

async function logoutUser() {
  if (auth && auth.currentUser) {
    try {
      await auth.signOut();
    } catch {
      // Ignore if Auth is not enabled
    }
  }
  setStoredSessionUser(null);
}

function watchAuthState(callback) {
  callback(getStoredSessionUser());

  if (auth) {
    auth.onAuthStateChanged((fbUser) => {
      if (fbUser && fbUser.email) {
        const userObj = { email: fbUser.email, source: "firebase-auth" };
        localStorage.setItem(SESSION_KEY, JSON.stringify(userObj));
        callback(userObj);
      } else {
        callback(getStoredSessionUser());
      }
    });
  }
}
