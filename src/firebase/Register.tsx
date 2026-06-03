import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./Firebase";

export const createSupermarketProfile = async (
  uid: string,
  data: {
    supermarketName: string;
    phone: string;
    address: string;
    email: string;
  }
) => {
  return setDoc(doc(db, "supermarkets", uid), {
    ...data,
    createdAt: serverTimestamp(),
  });
};
