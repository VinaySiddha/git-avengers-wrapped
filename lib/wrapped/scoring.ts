import type { AchievementSticker, PowerTier } from "./types";

const TIERS = [
  { label: "BYTE ROOKIE", min: 0 },
  { label: "COMMIT GOBLIN", min: 120 },
  { label: "MERGE MECHANIC", min: 300 },
  { label: "PR WARLORD", min: 650 },
  { label: "STAFF WIZARD", min: 1400 },
  { label: "OPEN-SOURCE MYTH", min: 3000 },
];

export function computePowerTier(input: {
  publicRepos: number;
  totalStars: number;
  totalForks: number;
  followers: number;
  languageCount: number;
  commitsBonus?: number;
}): PowerTier {
  const raw =
    input.publicRepos * 9 +
    Math.round(Math.sqrt(Math.max(0, input.totalStars)) * 42) +
    Math.round(Math.sqrt(Math.max(0, input.totalForks)) * 28) +
    Math.round(Math.sqrt(Math.max(0, input.followers)) * 22) +
    input.languageCount * 35 +
    (input.commitsBonus ?? 0);

  let tierIdx = 0;
  for (let i = 0; i < TIERS.length; i++) {
    if (raw >= TIERS[i].min) tierIdx = i;
  }

  const current = TIERS[tierIdx];
  const next = TIERS[tierIdx + 1];
  const progress = next
    ? Math.min(
        100,
        Math.max(6, Math.round(((raw - current.min) / (next.min - current.min)) * 100))
      )
    : 100;

  return {
    label: current.label,
    rank: tierIdx + 1,
    score: raw,
    nextLabel: next ? next.label : "MAXED OUT",
    nextScore: next ? next.min : raw,
    progress,
  };
}

export function buildStickers(input: {
  publicRepos: number;
  totalStars: number;
  followers: number;
  languageCount: number;
  joinedYear: number;
  topLang: string | null;
}): AchievementSticker[] {
  const list: AchievementSticker[] = [];
  const yearsOnGitHub = Math.max(0, new Date().getFullYear() - input.joinedYear);

  if (input.totalStars >= 1000) {
    list.push({
      title: "STAR MAGNET",
      detail: `${input.totalStars.toLocaleString()} stars collected`,
      color: "#FFE500",
      emoji: "⭐",
    });
  } else if (input.totalStars >= 50) {
    list.push({
      title: "RISING SIGNAL",
      detail: `${input.totalStars.toLocaleString()} stars earned`,
      color: "#FFE500",
      emoji: "✨",
    });
  } else {
    list.push({
      title: "INDIE BUILDER",
      detail: "Shipping before the hype",
      color: "#FFE500",
      emoji: "🛠️",
    });
  }

  if (input.languageCount >= 5) {
    list.push({
      title: "POLYGLOT MENACE",
      detail: `${input.languageCount} languages in rotation`,
      color: "#C6FF00",
      emoji: "🧠",
    });
  } else {
    list.push({
      title: input.topLang ? `${input.topLang.toUpperCase()} LOYALIST` : "CLEAN SLATE",
      detail: input.topLang ? `Committed to ${input.topLang}` : "Ready for repo #1",
      color: "#C6FF00",
      emoji: "⚡",
    });
  }

  if (input.publicRepos >= 30) {
    list.push({
      title: "REPO FACTORY",
      detail: `${input.publicRepos} public repos live`,
      color: "#FF4D8D",
      emoji: "🏭",
    });
  } else {
    list.push({
      title: "QUALITY OVER NOISE",
      detail: `${input.publicRepos} focused public repos`,
      color: "#FF4D8D",
      emoji: "🎯",
    });
  }

  if (yearsOnGitHub >= 6) {
    list.push({
      title: "GIT VETERAN",
      detail: `Shipping since ${input.joinedYear}`,
      color: "#00E5C3",
      emoji: "🏆",
    });
  } else {
    list.push({
      title: input.followers >= 100 ? "COMMUNITY FAVORITE" : "STEALTH MODE",
      detail: `${input.followers.toLocaleString()} followers watching`,
      color: "#00E5C3",
      emoji: "🚀",
    });
  }

  return list;
}

export function buildRoastAndHype(input: {
  username: string;
  publicRepos: number;
  totalStars: number;
  followers: number;
  topLang: string | null;
  topRepoName: string | null;
  languageCount: number;
}): { roastLines: string[]; hypeLines: string[] } {
  const lang = input.topLang ?? "mystery code";
  const repo = input.topRepoName ?? "untitled-final-v2";

  const roastLines = [
    `@${input.username} has ${input.publicRepos} public repos and somehow 80% of them are still waiting for a real README.`,
    `${lang} is doing ALL the heavy lifting while ${input.languageCount > 2 ? "4 half-started side quests gather dust" : "the other languages stay unemployed"}.`,
    `${input.totalStars.toLocaleString()} stars total — statistically your mom, two bots, and one genuinely impressed stranger.`,
    `${repo} was definitely refactored at 2 AM with a commit message that just said "fix".`,
    `Running ${input.followers.toLocaleString()} followers and still Googling how to exit Vim when nobody is looking.`,
  ];

  const hypeLines = [
    `@${input.username} put ${input.publicRepos} repositories in the open — most developers never hit "Publish" once.`,
    `${input.totalStars.toLocaleString()} stars earned purely by shipping real ${lang} work that other humans actually cared about.`,
    `${repo} is a legitimate headliner project with the momentum to anchor an entire portfolio.`,
    `${input.languageCount} ${input.languageCount === 1 ? "language" : "languages"} mastered across your public stack — adaptable, dangerous, and still leveling up.`,
    `${input.followers.toLocaleString()} developers chose to follow your trajectory. Keep building loud.`,
  ];

  return { roastLines, hypeLines };
}
