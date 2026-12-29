import type { AvengerId } from "./avengers";

export interface ArchivedHero {
  username: string;
  displayName: string;
  avatarUrl: string | null;
  avengerId: AvengerId;
  avengerName: string;
  avengerBg: string;
  avengerText: string;
  powerScore: number;
  publicRepos: number;
  totalStars: number;
  topLanguage: string;
  savedAt: string;
}

const STORAGE_KEY = "git-wrapped-avenger-archive-v1";

export function readHeroArchive(): ArchivedHero[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ArchivedHero[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHeroToArchive(entry: ArchivedHero): ArchivedHero[] {
  if (typeof window === "undefined") return [];
  const current = readHeroArchive();
  const next = [
    entry,
    ...current.filter(
      (item) => item.username.toLowerCase() !== entry.username.toLowerCase()
    ),
  ].slice(0, 12);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function removeHeroFromArchive(username: string): ArchivedHero[] {
  if (typeof window === "undefined") return [];
  const next = readHeroArchive().filter(
    (item) => item.username.toLowerCase() !== username.toLowerCase()
  );
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}
