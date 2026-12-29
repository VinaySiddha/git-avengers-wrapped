export type AvengerId =
  | "iron-man"
  | "thor"
  | "doctor-strange"
  | "black-panther"
  | "captain-america"
  | "spider-man"
  | "black-widow"
  | "hulk";

export interface AvengerProfile {
  id: AvengerId;
  name: string;
  codename: string;
  title: string;
  bg: string;
  accent: string;
  text: string;
  badgeText: string;
  tagline: string;
  superpower: string;
  unlockHint: string;
  favoriteStack: string;
}

export interface AvengerMatch {
  hero: AvengerProfile;
  matchPercent: number;
  reasons: string[];
  runnerUpName: string;
}

export const AVENGERS_ROSTER: AvengerProfile[] = [
  {
    id: "iron-man",
    name: "IRON MAN",
    codename: "MARK LXXXV",
    title: "The Systems Architect",
    bg: "#E63946",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Builds the tools that build the tools. Probably automated their coffee.",
    superpower: "Repulsor Refactor",
    unlockHint: "High stars, iconic repos, or heavy TypeScript / C / C++ engineering",
    favoriteStack: "TypeScript · C++ · Rust",
  },
  {
    id: "thor",
    name: "THOR",
    codename: "GOD OF DEPLOYS",
    title: "Open-Source Thunderlord",
    bg: "#3B5BFF",
    accent: "#C6FF00",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Drops one commit and the entire developer ecosystem feels the shockwave.",
    superpower: "Mjölnir Force-Push",
    unlockHint: "Massive star count, huge follower gravity, or legendary XP",
    favoriteStack: "C · Systems · Cloud",
  },
  {
    id: "doctor-strange",
    name: "DOCTOR STRANGE",
    codename: "SORCERER OF STACKS",
    title: "The Polyglot Mystic",
    bg: "#7C3AED",
    accent: "#00E5C3",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Jumps between 5+ programming dimensions without reading the docs twice.",
    superpower: "Time-Stone Rollback",
    unlockHint: "Mastered 5+ different languages across public repos",
    favoriteStack: "Polyglot · 5+ Languages",
  },
  {
    id: "black-panther",
    name: "BLACK PANTHER",
    codename: "VIBRANIUM BUILDER",
    title: "Precision Engineer",
    bg: "#111827",
    accent: "#C6FF00",
    text: "#FFFDF5",
    badgeText: "#0D0D0D",
    tagline: "Zero bloat. Silent releases. Every repository hits like pure vibranium.",
    superpower: "Zero-Bug Stealth",
    unlockHint: "High star-to-repo efficiency with a lean, focused portfolio",
    favoriteStack: "Rust · Go · Swift",
  },
  {
    id: "captain-america",
    name: "CAPTAIN AMERICA",
    codename: "FIRST COMMITTER",
    title: "The Git Veteran",
    bg: "#1D4ED8",
    accent: "#FF4D8D",
    text: "#FFFFFF",
    badgeText: "#FFFFFF",
    tagline: "Been shipping since before your favorite framework even had a v1.0.",
    superpower: "I Can Code All Day",
    unlockHint: "6+ years on GitHub with battle-tested consistency",
    favoriteStack: "Java · Go · TypeScript",
  },
  {
    id: "hulk",
    name: "HULK",
    codename: "REPO SMASHER",
    title: "The Prototype Monster",
    bg: "#C6FF00",
    accent: "#7C3AED",
    text: "#0D0D0D",
    badgeText: "#FFFFFF",
    tagline: "One weekend idea = 4 new repositories, 90 commits, and zero regrets.",
    superpower: "Hulk Ship!!",
    unlockHint: "25+ public repositories smashed into existence",
    favoriteStack: "Everything at once",
  },
  {
    id: "black-widow",
    name: "BLACK WIDOW",
    codename: "AGENT PYTHON",
    title: "Automation Specialist",
    bg: "#FF4D8D",
    accent: "#0D0D0D",
    text: "#FFFFFF",
    badgeText: "#C6FF00",
    tagline: "Writes one 40-line script that quietly replaces three entire meetings.",
    superpower: "Silent Pipeline",
    unlockHint: "Python, Shell, Ruby, or data/automation-heavy repos",
    favoriteStack: "Python · Shell · AI",
  },
  {
    id: "spider-man",
    name: "SPIDER-MAN",
    codename: "FRIENDLY NEIGHBORHOOD DEV",
    title: "Fast-Shipping Prodigy",
    bg: "#FFE500",
    accent: "#E63946",
    text: "#0D0D0D",
    badgeText: "#FFFFFF",
    tagline: "High energy, sharp UI instincts, and shipping faster than homework allows.",
    superpower: "Web-App Sense",
    unlockHint: "Frontend/JS/TS focus, fresh momentum, and creative side projects",
    favoriteStack: "JavaScript · TypeScript · CSS",
  },
];

export function matchAvenger(input: {
  username: string;
  publicRepos: number;
  ownRepos: number;
  totalStars: number;
  totalForks: number;
  followers: number;
  languageCount: number;
  topLang: string | null;
  joinedYear: number;
  powerScore: number;
}): AvengerMatch {
  const currentYear = new Date().getFullYear();
  const years = Math.max(0, currentYear - input.joinedYear);
  const starRatio = input.totalStars / Math.max(input.ownRepos, 1);
  const lang = (input.topLang || "").toLowerCase();

  // Weighted affinity score for every Avenger so results feel distinct & fair
  const scores: Record<AvengerId, number> = {
    "iron-man": 25,
    thor: 20,
    "doctor-strange": 22,
    "black-panther": 20,
    "captain-america": 20,
    hulk: 20,
    "black-widow": 20,
    "spider-man": 28,
  };

  // Stars & influence -> Thor / Iron Man
  if (input.totalStars >= 5000) scores.thor += 85;
  else if (input.totalStars >= 800) scores["iron-man"] += 68;
  else if (input.totalStars >= 150) scores["iron-man"] += 42;

  if (input.followers >= 1000) scores.thor += 52;
  else if (input.followers >= 200) scores["iron-man"] += 30;

  // Polyglot -> Doctor Strange
  if (input.languageCount >= 6) scores["doctor-strange"] += 88;
  else if (input.languageCount >= 4) scores["doctor-strange"] += 58;
  else if (input.languageCount >= 3) scores["doctor-strange"] += 26;

  // Repo volume -> Hulk
  if (input.publicRepos >= 50) scores.hulk += 84;
  else if (input.publicRepos >= 25) scores.hulk += 60;
  else if (input.publicRepos >= 15) scores.hulk += 30;

  // Efficiency & lean focus -> Black Panther
  if (starRatio >= 15 && input.ownRepos <= 35) scores["black-panther"] += 76;
  else if (input.ownRepos > 0 && input.ownRepos <= 15) scores["black-panther"] += 42;

  // Account longevity -> Captain America
  if (years >= 10) scores["captain-america"] += 78;
  else if (years >= 6) scores["captain-america"] += 58;
  else if (years >= 4) scores["captain-america"] += 28;

  // Language flavor boosts
  if (lang.includes("python") || lang.includes("shell") || lang.includes("ruby") || lang.includes("jupyter")) {
    scores["black-widow"] += 72;
  }
  if (lang.includes("typescript") || lang.includes("c++") || lang.includes("vue")) {
    scores["iron-man"] += 40;
  }
  if (lang.includes("javascript") || lang.includes("html") || lang.includes("css") || lang.includes("dart")) {
    scores["spider-man"] += 55;
  }
  if (lang.includes("rust") || lang.includes("go") || lang.includes("swift") || lang.includes("kotlin")) {
    scores["black-panther"] += 48;
  }
  if (lang === "c") {
    scores.thor += 45;
  }

  // Tie-break deterministically with username hash so every dev stays consistent
  let hash = 0;
  for (let i = 0; i < input.username.length; i++) {
    hash = (hash * 31 + input.username.charCodeAt(i)) % 997;
  }
  AVENGERS_ROSTER.forEach((hero, idx) => {
    scores[hero.id] += ((hash + idx * 13) % 9);
  });

  const ranked = [...AVENGERS_ROSTER].sort((a, b) => scores[b.id] - scores[a.id]);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const topScore = scores[winner.id];
  const matchPercent = Math.min(99, Math.max(74, Math.round(72 + (topScore / 145) * 26)));

  const reasons = buildReasons(winner.id, input, years, starRatio);

  return {
    hero: winner,
    matchPercent,
    reasons,
    runnerUpName: runnerUp.name,
  };
}

function buildReasons(
  id: AvengerId,
  input: {
    publicRepos: number;
    totalStars: number;
    followers: number;
    languageCount: number;
    topLang: string | null;
    joinedYear: number;
  },
  years: number,
  starRatio: number
): string[] {
  const langLabel = input.topLang ?? "mixed code";
  switch (id) {
    case "iron-man":
      return [
        `${input.totalStars.toLocaleString()} stars fueled by high-leverage ${langLabel} builds`,
        `${input.publicRepos} public repos engineered like a personal Stark Lab`,
        `${input.followers.toLocaleString()} devs orbiting your work`,
      ];
    case "thor":
      return [
        `${input.totalStars.toLocaleString()} stars — pure open-source lightning`,
        `${input.followers.toLocaleString()} followers across the developer realm`,
        `Shipping thunderously since ${input.joinedYear}`,
      ];
    case "doctor-strange":
      return [
        `${input.languageCount} languages woven across your public repos`,
        `Primary spellbook: ${langLabel}`,
        `${input.publicRepos} repositories across multiple dimensions`,
      ];
    case "black-panther":
      return [
        `Sharp ${Math.round(starRatio * 10) / 10} avg stars per own repo`,
        `Sleek ${langLabel} precision without bloat`,
        `${input.publicRepos} focused repositories ready for production`,
      ];
    case "captain-america":
      return [
        `${years}+ years standing strong on GitHub (since ${input.joinedYear})`,
        `${input.publicRepos} dependable public repos shipped`,
        `Leading steadily with ${langLabel}`,
      ];
    case "hulk":
      return [
        `${input.publicRepos} public repositories smashed into existence`,
        `${input.languageCount} languages caught in the blast radius`,
        `Unstoppable output led by ${langLabel}`,
      ];
    case "black-widow":
      return [
        `Mastery of ${langLabel} automation & precision scripts`,
        `${input.publicRepos} sleek, high-impact repos`,
        `Quietly collected ${input.totalStars.toLocaleString()} stars`,
      ];
    case "spider-man":
    default:
      return [
        `Agile ${langLabel} momentum across ${input.publicRepos} repos`,
        `Fast-moving builder energy since ${input.joinedYear}`,
        `${input.totalStars.toLocaleString()} stars earned in the open`,
      ];
  }
}

export function buildAvengerRoastAndHype(input: {
  username: string;
  hero: AvengerProfile;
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
    `@${input.username}, we matched you with ${input.hero.name} — mostly because ${input.publicRepos} repos is giving "built in a cave with a box of scraps" energy.`,
    `${lang} is doing ALL the superhero lifting while the other ${Math.max(0, input.languageCount - 1)} languages sit on the bench like Hawkeye.`,
    `${input.totalStars.toLocaleString()} stars total — Thanos could snap half away and somehow your mom's star would survive.`,
    `Even ${input.hero.name} wouldn't push directly to main at 2 AM inside ${repo} with the commit message "final fix".`,
    `${input.followers.toLocaleString()} followers watching you pretend you didn't just Google a basic regex for 15 minutes.`,
  ];

  const hypeLines = [
    `AVENGERS ASSEMBLE! @${input.username} officially earned ${input.hero.name} (${input.hero.codename}) status!`,
    `${input.totalStars.toLocaleString()} stars earned purely by shipping real ${lang} work — zero Infinity Stones required.`,
    `${repo} hits with main-character energy. That's a certified headliner project.`,
    `${input.languageCount} ${input.languageCount === 1 ? "language" : "languages"} unlocked across ${input.publicRepos} public repos. Pure ${input.hero.superpower}.`,
    `${input.followers.toLocaleString()} developers chose to join your squad. Suit up and keep shipping.`,
  ];

  return { roastLines, hypeLines };
}
