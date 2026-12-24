import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  collection,
  query,
  where,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const ADMIN_EMAIL = "liviomayesta10@gmail.com";

export function isAdminUser(user) {
  return Boolean(
    user &&
    user.emailVerified === true &&
    typeof user.email === "string" &&
    user.email.toLowerCase() === ADMIN_EMAIL
  );
}

export const OperationType = Object.freeze({
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  LIST: "list",
  GET: "get",
  WRITE: "write"
});

export function handleFirestoreError(error, operationType, path) {
  const u = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u ? u.uid : null,
      email: u ? u.email : null,
      emailVerified: u ? u.emailVerified : null,
      isAnonymous: u ? u.isAnonymous : null,
      tenantId: u ? u.tenantId : null,
      providerInfo: u && Array.isArray(u.providerData)
        ? u.providerData.map((p) => ({ providerId: p.providerId, email: p.email }))
        : []
    }
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function getStandaloneUrl() {
  const url = new URL(window.location.href);
  if (url.hostname === "127.0.0.1") {
    url.hostname = "localhost";
  }
  return url.toString();
}

export function isEmbeddedIframe() {
  try {
    return window.self !== window.top;
  } catch (_) {
    return true;
  }
}

export async function signInWithGoogle() {
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === "127.0.0.1") {
    standaloneUrl.hostname = "localhost";
    window.location.replace(standaloneUrl.toString());
    return { user: null, redirected: true };
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  try {
    const result = await signInWithPopup(auth, provider);
    return { user: result.user, error: null, needsExternalBrowser: false, standaloneUrl: standaloneUrl.toString() };
  } catch (err) {
    const code = err && err.code ? err.code : "";
    const popupFallbackCodes = new Set([
      "auth/popup-blocked",
      "auth/popup-closed-by-user",
      "auth/cancelled-popup-request",
      "auth/unauthorized-domain"
    ]);
    const needsExternalBrowser = isEmbeddedIframe() || popupFallbackCodes.has(code);
    return {
      user: null,
      error: err instanceof Error ? err.message : String(err),
      code,
      needsExternalBrowser,
      standaloneUrl: standaloneUrl.toString()
    };
  }
}

export async function signOutUser() {
  await firebaseSignOut(auth);
}

export async function syncUserProfile(user) {
  if (!user || !user.uid || !user.email) return;
  const path = `users/${user.uid}`;
  const ref = doc(db, "users", user.uid);
  const displayName = String(user.displayName || user.email.split("@")[0] || "Pembelajar").slice(0, 100);
  const photoURL = typeof user.photoURL === "string" && /^https?:\/\//.test(user.photoURL)
    ? user.photoURL.slice(0, 2048)
    : "";

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        displayName,
        photoURL,
        lastLoginAt: serverTimestamp()
      });
    } else {
      await setDoc(ref, {
        uid: user.uid,
        displayName,
        email: String(user.email).slice(0, 320),
        photoURL,
        role: "learner",
        createdAt: serverTimestamp(),
        lastLoginAt: serverTimestamp()
      });
    }
  } catch (err) {
    // Log structured error without blocking UI navigation
    try {
      handleFirestoreError(err, OperationType.WRITE, path);
    } catch (_) {}
  }
}

export function subscribeAuth(callback) {
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      syncUserProfile(user);
    }
    callback(user);
  });
}

/* ============================================================================
   LEARNER SUBSCRIPTIONS & WRITES
   ============================================================================ */

export function subscribeAllModuleProgress(uid, onData, onError) {
  const path = "module_progress";
  const q = query(collection(db, path), where("ownerId", "==", uid));
  return onSnapshot(
    q,
    (snap) => {
      const map = {};
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        if (d && d.moduleId) {
          map[d.moduleId] = { id: docSnap.id, ...d };
        }
      });
      onData(map);
    },
    (err) => {
      try { handleFirestoreError(err, OperationType.LIST, path); }
      catch (wrapped) { if (onError) onError(wrapped); }
    }
  );
}

export function subscribeModuleProgress(uid, moduleId, onData, onError) {
  const docId = `${uid}_${moduleId}`;
  const path = `module_progress/${docId}`;
  const ref = doc(db, "module_progress", docId);
  return onSnapshot(
    ref,
    (snap) => {
      onData(snap.exists() ? { id: snap.id, ...snap.data() } : null);
    },
    (err) => {
      try { handleFirestoreError(err, OperationType.GET, path); }
      catch (wrapped) { if (onError) onError(wrapped); }
    }
  );
}

export function subscribeLearningHistory(uid, onData, onError) {
  const path = "learning_history";
  const q = query(collection(db, path), where("ownerId", "==", uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = [];
      snap.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() });
      });
      items.sort((a, b) => {
        const ta = a.createdAt && typeof a.createdAt.toMillis === "function" ? a.createdAt.toMillis() : 0;
        const tb = b.createdAt && typeof b.createdAt.toMillis === "function" ? b.createdAt.toMillis() : 0;
        return tb - ta;
      });
      onData(items);
    },
    (err) => {
      try { handleFirestoreError(err, OperationType.LIST, path); }
      catch (wrapped) { if (onError) onError(wrapped); }
    }
  );
}

export async function ensureSignedIn() {
  if (auth.currentUser) {
    return { user: auth.currentUser, error: null, needsExternalBrowser: false };
  }
  return signInWithGoogle();
}

export async function saveModuleProgress(moduleId, { lastChapterId, completedChapters }) {
  const authRes = await ensureSignedIn();
  if (!authRes.user) {
    return { saved: false, ...authRes };
  }

  const uid = authRes.user.uid;
  const cleanCompleted = Array.from(
    new Set((completedChapters || []).filter((c) => typeof c === "string" && /^[a-z0-9-]+$/.test(c)))
  ).slice(0, 50);
  const cleanLast = typeof lastChapterId === "string" && /^[a-z0-9-]+$/.test(lastChapterId)
    ? lastChapterId
    : "bab1";

  const docId = `${uid}_${moduleId}`;
  const path = `module_progress/${docId}`;
  const ref = doc(db, "module_progress", docId);

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        lastChapterId: cleanLast,
        completedChapters: cleanCompleted,
        updatedAt: serverTimestamp()
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        moduleId,
        lastChapterId: cleanLast,
        completedChapters: cleanCompleted,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }
    return { saved: true, user: authRes.user };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function resetModuleProgress(moduleId) {
  if (!auth.currentUser) return { reset: false };
  const uid = auth.currentUser.uid;
  const docId = `${uid}_${moduleId}`;
  const path = `module_progress/${docId}`;
  try {
    await deleteDoc(doc(db, "module_progress", docId));
    return { reset: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function recordLearningHistory({
  moduleId,
  chapterId,
  chapterTitle,
  actionType,
  note,
  codeSnippet = ""
}) {
  const authRes = await ensureSignedIn();
  if (!authRes.user) {
    return { saved: false, ...authRes };
  }

  const uid = authRes.user.uid;
  const path = "learning_history";
  const allowedActions = new Set(["chapter_completed", "quiz_passed", "code_saved"]);
  const safeAction = allowedActions.has(actionType) ? actionType : "chapter_completed";

  try {
    const docRef = await addDoc(collection(db, path), {
      ownerId: uid,
      moduleId: String(moduleId).slice(0, 64),
      chapterId: String(chapterId).slice(0, 32),
      chapterTitle: String(chapterTitle || "").slice(0, 150),
      actionType: safeAction,
      note: String(note || "").slice(0, 300),
      codeSnippet: String(codeSnippet || "").slice(0, 8000),
      createdAt: serverTimestamp()
    });
    return { saved: true, id: docRef.id, user: authRes.user };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteHistoryEntry(entryId) {
  if (!auth.currentUser) return { deleted: false };
  const path = `learning_history/${entryId}`;
  try {
    await deleteDoc(doc(db, "learning_history", entryId));
    return { deleted: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

/* ============================================================================
   ADMIN-ONLY SUBSCRIPTIONS & LEARNER ROSTER MANAGEMENT
   ============================================================================ */

export function subscribeAdminUsers(onData, onError) {
  const path = "users";
  return onSnapshot(
    collection(db, path),
    (snap) => {
      const list = [];
      snap.forEach((docSnap) => list.push({ id: docSnap.id, ...docSnap.data() }));
      onData(list);
    },
    (err) => {
      try { handleFirestoreError(err, OperationType.LIST, path); }
      catch (wrapped) { if (onError) onError(wrapped); }
    }
  );
}

export function subscribeAdminEnrolledUsers(onData, onError) {
  const path = "enrolled_users";
  return onSnapshot(
    collection(db, path),
    (snap) => {
      const list = [];
      snap.forEach((docSnap) => list.push({ id: docSnap.id, ...docSnap.data() }));
      list.sort((a, b) => {
        const ta = a.createdAt && typeof a.createdAt.toMillis === "function" ? a.createdAt.toMillis() : 0;
        const tb = b.createdAt && typeof b.createdAt.toMillis === "function" ? b.createdAt.toMillis() : 0;
        return tb - ta;
      });
      onData(list);
    },
    (err) => {
      try { handleFirestoreError(err, OperationType.LIST, path); }
      catch (wrapped) { if (onError) onError(wrapped); }
    }
  );
}

export function subscribeAdminAllProgress(onData, onError) {
  const path = "module_progress";
  return onSnapshot(
    collection(db, path),
    (snap) => {
      const list = [];
      snap.forEach((docSnap) => list.push({ id: docSnap.id, ...docSnap.data() }));
      onData(list);
    },
    (err) => {
      try { handleFirestoreError(err, OperationType.LIST, path); }
      catch (wrapped) { if (onError) onError(wrapped); }
    }
  );
}

export function subscribeAdminAllHistory(onData, onError) {
  const path = "learning_history";
  return onSnapshot(
    collection(db, path),
    (snap) => {
      const list = [];
      snap.forEach((docSnap) => list.push({ id: docSnap.id, ...docSnap.data() }));
      list.sort((a, b) => {
        const ta = a.createdAt && typeof a.createdAt.toMillis === "function" ? a.createdAt.toMillis() : 0;
        const tb = b.createdAt && typeof b.createdAt.toMillis === "function" ? b.createdAt.toMillis() : 0;
        return tb - ta;
      });
      onData(list);
    },
    (err) => {
      try { handleFirestoreError(err, OperationType.LIST, path); }
      catch (wrapped) { if (onError) onError(wrapped); }
    }
  );
}

export async function addEnrolledUser({ displayName, email, groupName = "Umum", notes = "" }) {
  if (!auth.currentUser || !isAdminUser(auth.currentUser)) {
    throw new Error("Hanya admin yang dapat menambahkan pengguna.");
  }
  const cleanEmail = String(email || "").trim().toLowerCase().slice(0, 320);
  const cleanName = String(displayName || "").trim().slice(0, 100);
  const cleanGroup = String(groupName || "Umum").trim().slice(0, 80) || "Umum";
  const cleanNotes = String(notes || "").trim().slice(0, 300);

  if (!cleanName) throw new Error("Nama pengguna wajib diisi.");
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[.][a-zA-Z]{2,}$/.test(cleanEmail)) {
    throw new Error("Format email tidak valid.");
  }

  const path = "enrolled_users";
  try {
    const ref = await addDoc(collection(db, path), {
      email: cleanEmail,
      displayName: cleanName,
      groupName: cleanGroup,
      notes: cleanNotes,
      addedBy: auth.currentUser.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { id: ref.id };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateEnrolledUser(enrollId, { displayName, email, groupName, notes }) {
  if (!auth.currentUser || !isAdminUser(auth.currentUser)) {
    throw new Error("Hanya admin yang dapat mengubah data pengguna.");
  }
  const cleanEmail = String(email || "").trim().toLowerCase().slice(0, 320);
  const cleanName = String(displayName || "").trim().slice(0, 100);
  const cleanGroup = String(groupName || "Umum").trim().slice(0, 80) || "Umum";
  const cleanNotes = String(notes || "").trim().slice(0, 300);

  if (!cleanName) throw new Error("Nama pengguna wajib diisi.");
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[.][a-zA-Z]{2,}$/.test(cleanEmail)) {
    throw new Error("Format email tidak valid.");
  }

  const path = `enrolled_users/${enrollId}`;
  try {
    await updateDoc(doc(db, "enrolled_users", enrollId), {
      email: cleanEmail,
      displayName: cleanName,
      groupName: cleanGroup,
      notes: cleanNotes,
      updatedAt: serverTimestamp()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteEnrolledUser(enrollId) {
  if (!auth.currentUser || !isAdminUser(auth.currentUser)) {
    throw new Error("Hanya admin yang dapat menghapus pengguna.");
  }
  const path = `enrolled_users/${enrollId}`;
  try {
    await deleteDoc(doc(db, "enrolled_users", enrollId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
