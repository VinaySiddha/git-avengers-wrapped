export interface UserProfileDoc {
  uid: string;
  githubUsername: string | null;
  displayName: string;
  email: string | null;
  photoURL: string | null;
  provider: "github";
  createdAt?: string;
  lastSignInAt: string;
  updatedAt: string;
}

export interface SnapshotDoc {
  id: string;
  year: number;
  mode: "public-github";
  totalStars: number;
  publicRepos: number;
  topLanguage: string | null;
  savedAt: string;
}
