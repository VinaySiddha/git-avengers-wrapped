import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  collection,
  getDocs,
  orderBy,
  query,
  limit,
} from "firebase/firestore";
import { getFirebaseDb } from "./client";
import type { UserProfileDoc, SnapshotDoc } from "./types";

export async function upsertUserProfile(profile: {
  uid: string;
  githubUsername: string | null;
  displayName: string;
  email: string | null;
  photoURL: string | null;
}): Promise<UserProfileDoc | null> {
  const db = getFirebaseDb();
  if (!db) return null;

  const ref = doc(db, "users", profile.uid);
  const existing = await getDoc(ref);
  const nowIso = new Date().toISOString();

  const data: UserProfileDoc = {
    uid: profile.uid,
    githubUsername:
      profile.githubUsername ??
      (existing.exists()
        ? ((existing.data().githubUsername as string | null) ?? null)
        : null),
    displayName: profile.displayName,
    email: profile.email,
    photoURL: profile.photoURL,
    provider: "github",
    createdAt: existing.exists()
      ? ((existing.data().createdAt as string | undefined) ?? nowIso)
      : nowIso,
    lastSignInAt: nowIso,
    updatedAt: nowIso,
  };

  await setDoc(
    ref,
    {
      ...data,
      updatedAtServer: serverTimestamp(),
    },
    { merge: true }
  );

  return data;
}

export async function getUserProfile(
  uid: string
): Promise<UserProfileDoc | null> {
  const db = getFirebaseDb();
  if (!db) return null;

  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  return snap.data() as UserProfileDoc;
}

export async function saveWrappedSnapshot(
  uid: string,
  snapshot: Omit<SnapshotDoc, "id" | "savedAt">
): Promise<SnapshotDoc | null> {
  const db = getFirebaseDb();
  if (!db) return null;

  const id = `${snapshot.year}-${snapshot.mode}`;
  const savedAt = new Date().toISOString();
  const payload: SnapshotDoc = {
    id,
    ...snapshot,
    savedAt,
  };

  await setDoc(
    doc(db, "users", uid, "snapshots", id),
    {
      ...payload,
      savedAtServer: serverTimestamp(),
    },
    { merge: true }
  );

  return payload;
}

export async function getRecentSnapshots(uid: string): Promise<SnapshotDoc[]> {
  const db = getFirebaseDb();
  if (!db) return [];

  const q = query(
    collection(db, "users", uid, "snapshots"),
    orderBy("savedAt", "desc"),
    limit(5)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as SnapshotDoc);
}
