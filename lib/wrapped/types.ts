import type { AvengerMatch } from "./avengers";

export interface LanguageSlice {
  name: string;
  percentage: number;
  count: number;
  color: string;
}

export interface MonthlyActivityPoint {
  month: string;
  commits: number;
  reposUpdated: number;
}

export interface DailyContribution {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionSummary {
  source: "calendar" | "events" | "repos";
  totalContributions: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: { date: string; count: number } | null;
  busiestWeekday: string;
  weekendSharePct: number;
  days: DailyContribution[];
}

export interface TopRepoItem {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
}

export interface PowerTier {
  label: string;
  rank: number;
  score: number;
  nextLabel: string;
  nextScore: number;
  progress: number;
}

export interface AchievementSticker {
  title: string;
  detail: string;
  color: string;
  emoji: string;
}

export interface WrappedData {
  mode: "demo" | "live-public";
  year: number;
  displayName: string;
  username: string;
  avatarUrl: string | null;
  headline: string;
  archetype: string;
  archetypeTagline: string;
  bio: string | null;
  avenger: AvengerMatch;
  power: PowerTier;
  contributions: ContributionSummary;
  stats: {
    primaryValue: number;
    primaryLabel: string;
    secondaryValue: number;
    secondaryLabel: string;
    tertiaryValue: number;
    tertiaryLabel: string;
    quaternaryValue: string;
    quaternaryLabel: string;
  };
  battleStats: {
    publicRepos: number;
    ownRepos: number;
    totalStars: number;
    totalForks: number;
    followers: number;
    languageCount: number;
    joinedYear: number;
  };
  rhythm: {
    peakLabel: string;
    peakSubtitle: string;
    note: string;
    monthly: MonthlyActivityPoint[];
    chartKey: "commits" | "reposUpdated";
  };
  languages: LanguageSlice[];
  topRepos: TopRepoItem[];
  heatmap: number[];
  highlights: { label: string; value: string }[];
  stickers: AchievementSticker[];
  roastLines: string[];
  hypeLines: string[];
  disclaimer: string;
}
