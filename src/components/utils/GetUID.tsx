import { auth } from "../../firebase/Firebase";


/**
 * Returns the current user's UID.
 * Use this in every component that fetches user-specific data.
 */
export const getUID = (): string | null => {
  return auth.currentUser?.uid ?? null;
};