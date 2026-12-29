"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getAdditionalUserInfo,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { createGitHubProvider, getFirebaseAuth } from "@/lib/firebase/client";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getUserProfile, upsertUserProfile } from "@/lib/firebase/profile";
import type { UserProfileDoc } from "@/lib/firebase/types";

interface AuthContextValue {
  user: User | null;
  profile: UserProfileDoc | null;
  loading: boolean;
  signingIn: boolean;
  isConfigured: boolean;
  error: string | null;
  firestoreWarning: string | null;
  signInWithGitHub: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function formatAuthError(err: unknown): string {
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "auth/popup-closed-by-user":
        return "Sign-in popup was closed before completing.";
      case "auth/cancelled-popup-request":
        return "Another sign-in popup is already open.";
      case "auth/popup-blocked":
        return "Popup was blocked by your browser. Please allow popups for this site and retry.";
      case "auth/account-exists-with-different-credential":
        return "An account already exists with this email using a different sign-in method.";
      case "auth/operation-not-allowed":
        return "GitHub sign-in is not enabled yet. Turn it on in Firebase Console → Authentication → Sign-in method.";
      case "auth/unauthorized-domain":
        return "This domain is not authorized in Firebase Console → Authentication → Settings → Authorized domains.";
      case "auth/invalid-api-key":
        return "Invalid Firebase API key. Double-check NEXT_PUBLIC_FIREBASE_API_KEY in .env.local.";
      case "auth/network-request-failed":
        return "Network error while contacting Firebase. Please check your connection.";
      default:
        return err.message || "GitHub sign-in failed. Please try again.";
    }
  }
  return "GitHub sign-in failed. Please try again.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firestoreWarning, setFirestoreWarning] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setProfile(null);
        setFirestoreWarning(null);
        setLoading(false);
        return;
      }

      try {
        const stored = await getUserProfile(nextUser.uid);
        if (stored) {
          setProfile(stored);
          setFirestoreWarning(null);
        } else {
          // Fallback to creating basic profile doc if missing
          const created = await upsertUserProfile({
            uid: nextUser.uid,
            githubUsername: null,
            displayName: nextUser.displayName || "GitHub Developer",
            email: nextUser.email,
            photoURL: nextUser.photoURL,
          });
          if (created) setProfile(created);
          setFirestoreWarning(null);
        }
      } catch {
        setFirestoreWarning(
          "Signed in! Create a Firestore database and deploy firestore.rules to persist profile & Wrapped snapshots."
        );
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGitHub = useCallback(async () => {
    setError(null);
    setFirestoreWarning(null);

    const auth = getFirebaseAuth();
    if (!auth) {
      setError(
        "Firebase is not configured yet. Copy .env.example to .env.local and add your Firebase Web App credentials."
      );
      return false;
    }

    setSigningIn(true);
    try {
      const provider = createGitHubProvider();
      const credential = await signInWithPopup(auth, provider);
      const additional = getAdditionalUserInfo(credential);
      const githubUsername =
        additional?.username ??
        (typeof additional?.profile?.login === "string"
          ? additional.profile.login
          : null);

      const displayName =
        credential.user.displayName || githubUsername || "GitHub Developer";

      try {
        const saved = await upsertUserProfile({
          uid: credential.user.uid,
          githubUsername,
          displayName,
          email: credential.user.email,
          photoURL: credential.user.photoURL,
        });
        if (saved) setProfile(saved);
      } catch {
        setProfile({
          uid: credential.user.uid,
          githubUsername,
          displayName,
          email: credential.user.email,
          photoURL: credential.user.photoURL,
          provider: "github",
          lastSignInAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        setFirestoreWarning(
          "Signed in! Enable Firestore Database and apply firestore.rules to save your profile and snapshots."
        );
      }

      return true;
    } catch (err) {
      setError(formatAuthError(err));
      return false;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    await signOut(auth);
    setProfile(null);
    setFirestoreWarning(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signingIn,
        isConfigured: isFirebaseConfigured,
        error,
        firestoreWarning,
        signInWithGitHub,
        signOutUser,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>.");
  }
  return ctx;
}
