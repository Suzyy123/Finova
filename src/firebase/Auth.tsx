import { auth, db } from "./Firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updatePassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

/**
 * Creates a user in Auth AND saves their details to Firestore
 */
export const doCreateUserWithEmailAndPassword = async (
  email: string,
  password: string,
  extraData: any
) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );
  const user = userCredential.user;

  await setDoc(doc(db, "supermarkets", user.uid), {
    uid: user.uid,
    supermarketname: extraData.supermarketname || "N/A",
    email: email.trim(),
    phone: extraData.phone || "N/A",
    address: extraData.address || "N/A",
    createdAt: new Date().toISOString(),
  });

  return userCredential;
};

/**
 * Sign In with Email & Password
 */
export const doSignInWithEmailAndPassword = async (
  email: string,
  password: string
) => {
  try {
    return await signInWithEmailAndPassword(auth, email.trim(), password);
  } catch (error: any) {
    console.error("Login Error:", error.code);
    throw error;
  }
};

/**
 * Sign In with Google
 */
export const doSignInWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  const userCredential = await signInWithPopup(auth, provider);
  const user = userCredential.user;

  // Save to Firestore only if first time (don't overwrite existing data)
  const docRef = doc(db, "supermarkets", user.uid);
  const existing = await getDoc(docRef);

  if (!existing.exists()) {
    await setDoc(docRef, {
      uid: user.uid,
      supermarketname: user.displayName || "My Supermarket",
      email: user.email || "",
      phone: "N/A",
      address: "N/A",
      createdAt: new Date().toISOString(),
    });
  }

  return userCredential;
};

/**
 * Sign Out
 */
export const doSignOut = async () => {
  return signOut(auth);
};

/**
 * Password Reset
 */
export const doPasswordReset = async (email: string) => {
  return sendPasswordResetEmail(auth, email);
};

/**
 * Password Update
 */
export const doPasswordUpdate = async (password: string) => {
  if (!auth.currentUser) throw new Error("No user is signed in");
  return updatePassword(auth.currentUser, password);
};