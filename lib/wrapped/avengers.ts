export type AvengerId =
  | "iron-man"
  | "captain-america"
  | "thor"
  | "hulk"
  | "black-widow"
  | "hawkeye"
  | "spider-man"
  | "doctor-strange"
  | "black-panther"
  | "scarlet-witch"
  | "vision"
  | "ant-man"
  | "wasp"
  | "captain-marvel"
  | "falcon"
  | "winter-soldier"
  | "war-machine"
  | "star-lord"
  | "rocket"
  | "groot";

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
  source?: "gemini" | "local";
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
    unlockHint: "High stars, iconic repos, or heavy TypeScript / C++ engineering",
    favoriteStack: "TypeScript · C++ · Rust",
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
    id: "hawkeye",
    name: "HAWKEYE",
    codename: "NEVER MISSES",
    title: "Precision Debugger",
    bg: "#6D28D9",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Zero wasted commits. Every single pull request lands straight in bullseye.",
    superpower: "Zero-Diff Fix",
    unlockHint: "Compact, clean repo count with consistent contributions",
    favoriteStack: "Go · C · CLI Tools",
  },
  {
    id: "spider-man",
    name: "SPIDER-MAN",
    codename: "NEIGHBORHOOD DEV",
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
    id: "scarlet-witch",
    name: "SCARLET WITCH",
    codename: "CHAOS COMPILER",
    title: "Reality-Bending Coder",
    bg: "#BE123C",
    accent: "#FF99C8",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Rewrites the entire architecture from scratch and somehow it works first try.",
    superpower: "Hex Refactor",
    unlockHint: "Ambitious experimental AI, shaders, or creative frontend repos",
    favoriteStack: "Python · WebGL · TypeScript",
  },
  {
    id: "vision",
    name: "VISION",
    codename: "MIND STONE AI",
    title: "Algorithmic Sage",
    bg: "#0F766E",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Pure logic, zero emotions, O(1) solutions while everyone else writes nested loops.",
    superpower: "Synthezoid Proof",
    unlockHint: "ML, data science, algorithms, or ultra-steady contribution rhythm",
    favoriteStack: "Python · Julia · C++",
  },
  {
    id: "ant-man",
    name: "ANT-MAN",
    codename: "MICRO-SERVICE HERO",
    title: "Tiny-Bundle Specialist",
    bg: "#DC2626",
    accent: "#00E5C3",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Shrinks a 400 MB monster build down to 12 kB and cracks a joke about it.",
    superpower: "Quantum Minify",
    unlockHint: "Minimal utilities, micro-libraries, and nimble side projects",
    favoriteStack: "JavaScript · HTML · Lua",
  },
  {
    id: "wasp",
    name: "WASP",
    codename: "SWIFT SHIPPER",
    title: "Agile Design Engineer",
    bg: "#FACC15",
    accent: "#0D0D0D",
    text: "#0D0D0D",
    badgeText: "#FFE500",
    tagline: "Flies through tickets before standup even finishes loading Zoom.",
    superpower: "Blaster PR Merge",
    unlockHint: "Clean mobile/UI repos with crisp high-velocity bursts",
    favoriteStack: "Swift · Kotlin · TypeScript",
  },
  {
    id: "captain-marvel",
    name: "CAPTAIN MARVEL",
    codename: "COSMIC SCALE",
    title: "Photon-Speed Builder",
    bg: "#F97316",
    accent: "#1D4ED8",
    text: "#FFFFFF",
    badgeText: "#FFFFFF",
    tagline: "Ships global-scale releases with enough energy to power three startups.",
    superpower: "Binary Burst",
    unlockHint: "Huge annual contribution total & unstoppable streak energy",
    favoriteStack: "Rust · Go · TypeScript",
  },
  {
    id: "falcon",
    name: "FALCON",
    codename: "CLOUD WING",
    title: "Infra Aviator",
    bg: "#2563EB",
    accent: "#C6FF00",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Keeps every deployment soaring smoothly at 30,000 feet with zero downtime.",
    superpower: "Redwing Monitor",
    unlockHint: "DevOps, Docker, CI/CD, APIs, or cloud infrastructure repos",
    favoriteStack: "Shell · HCL · Go",
  },
  {
    id: "winter-soldier",
    name: "WINTER SOLDIER",
    codename: "LEGACY ASSASSIN",
    title: "Battle-Hardened Maintainer",
    bg: "#334155",
    accent: "#FF4D8D",
    text: "#FFFFFF",
    badgeText: "#FFFFFF",
    tagline: "Shows up in the darkest git blame history and quietly saves the release.",
    superpower: "Vibranium Rebase",
    unlockHint: "Late-night/weekend grinder with fearless deep-code maintenance",
    favoriteStack: "C · C++ · Assembly",
  },
  {
    id: "war-machine",
    name: "WAR MACHINE",
    codename: "HEAVY ARTILLERY",
    title: "Enterprise Tank",
    bg: "#475569",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Brings strict types, CI checks, and armored test coverage to every repo.",
    superpower: "Full-Stack Barrage",
    unlockHint: "Strong fork count, mature backends, Java/C#/.NET systems",
    favoriteStack: "Java · C# · TypeScript",
  },
  {
    id: "star-lord",
    name: "STAR-LORD",
    codename: "MIX-TAPE DEV",
    title: "Vibe-Driven Creator",
    bg: "#EA580C",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Ships wild experimental ideas on pure vibes, synthwave playlists, and luck.",
    superpower: "Awesome Commit Vol. 2",
    unlockHint: "Playful eclectic repos, web toys, games, or diverse experiments",
    favoriteStack: "JavaScript · Unity · Python",
  },
  {
    id: "rocket",
    name: "ROCKET",
    codename: "HACKSMITH",
    title: "Clever Tinkerer",
    bg: "#0891B2",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Scraps together three random APIs and builds the coolest tool in the galaxy.",
    superpower: "Scrap-Heap Hack",
    unlockHint: "Creative CLI hacks, bots, automation, and hardware/IoT builds",
    favoriteStack: "Python · Rust · C",
  },
  {
    id: "groot",
    name: "GROOT",
    codename: "I AM COMMIT",
    title: "Steady Evergreen Dev",
    bg: "#15803D",
    accent: "#C6FF00",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "I am git commit. One calm green square every single day until the forest grows.",
    superpower: "Branch Growth",
    unlockHint: "Consistent long streaks and calm evergreen contribution graphs",
    favoriteStack: "JavaScript · Markdown · Docs",
  },
];

export function getAvengerById(id: string | undefined): AvengerProfile | undefined {
  return AVENGERS_ROSTER.find((h) => h.id === id);
}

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
  longestStreak?: number;
  weekendSharePct?: number;
  totalContributions?: number;
}): AvengerMatch {
  const currentYear = new Date().getFullYear();
  const years = Math.max(0, currentYear - input.joinedYear);
  const starRatio = input.totalStars / Math.max(input.ownRepos, 1);
  const lang = (input.topLang || "").toLowerCase();
  const streak = input.longestStreak ?? 0;
  const weekendPct = input.weekendSharePct ?? 0;
  const totalContrib = input.totalContributions ?? 0;

  const scores: Record<AvengerId, number> = {
    "iron-man": 24,
    "captain-america": 20,
    thor: 20,
    hulk: 20,
    "black-widow": 20,
    hawkeye: 20,
    "spider-man": 24,
    "doctor-strange": 22,
    "black-panther": 20,
    "scarlet-witch": 18,
    vision: 18,
    "ant-man": 18,
    wasp: 18,
    "captain-marvel": 18,
    falcon: 18,
    "winter-soldier": 18,
    "war-machine": 18,
    "star-lord": 20,
    rocket: 20,
    groot: 18,
  };

  if (input.totalStars >= 5000) scores.thor += 85;
  else if (input.totalStars >= 800) scores["iron-man"] += 68;
  else if (input.totalStars >= 150) scores["iron-man"] += 38;

  if (input.followers >= 1000) scores.thor += 52;
  else if (input.followers >= 200) scores["iron-man"] += 30;

  if (input.languageCount >= 6) scores["doctor-strange"] += 86;
  else if (input.languageCount >= 4) scores["doctor-strange"] += 52;

  if (input.publicRepos >= 50) scores.hulk += 84;
  else if (input.publicRepos >= 25) scores.hulk += 58;

  if (starRatio >= 15 && input.ownRepos <= 35) scores["black-panther"] += 76;
  else if (input.ownRepos > 0 && input.ownRepos <= 10) scores.hawkeye += 58;

  if (years >= 10) scores["captain-america"] += 78;
  else if (years >= 6) scores["captain-america"] += 54;

  if (totalContrib >= 1200) scores["captain-marvel"] += 76;
  if (streak >= 30) scores.groot += 78;
  else if (streak >= 14) scores.groot += 42;

  if (weekendPct >= 36) scores["winter-soldier"] += 60;
  if (input.totalForks >= 80) scores["war-machine"] += 56;

  if (lang.includes("python") || lang.includes("jupyter")) {
    scores["black-widow"] += 56;
    scores.vision += 46;
  }
  if (lang.includes("shell") || lang.includes("hcl") || lang.includes("dockerfile")) {
    scores.falcon += 72;
  }
  if (lang.includes("typescript") || lang.includes("vue")) {
    scores["iron-man"] += 34;
    scores.wasp += 32;
  }
  if (lang.includes("javascript") || lang.includes("html") || lang.includes("css")) {
    scores["spider-man"] += 48;
    scores["star-lord"] += 32;
  }
  if (lang.includes("rust") || lang.includes("go")) {
    scores["black-panther"] += 46;
    scores.rocket += 40;
  }
  if (lang.includes("java") || lang.includes("c#") || lang.includes("kotlin")) {
    scores["war-machine"] += 58;
  }
  if (lang.includes("swift") || lang.includes("dart")) {
    scores.wasp += 56;
  }
  if (lang === "c" || lang === "c++") {
    scores["winter-soldier"] += 46;
    scores.thor += 36;
  }
  if (lang.includes("lua") || lang.includes("ruby")) {
    scores["ant-man"] += 58;
  }
  if (lang.includes("glsl") || lang.includes("shader")) {
    scores["scarlet-witch"] += 74;
  }

  // Deterministic tie-breaker so each username gets a stable exciting match
  let hash = 0;
  for (let i = 0; i < input.username.length; i++) {
    hash = (hash * 31 + input.username.charCodeAt(i)) % 997;
  }
  AVENGERS_ROSTER.forEach((hero, idx) => {
    scores[hero.id] += (hash + idx * 17) % 14;
  });

  const ranked = [...AVENGERS_ROSTER].sort((a, b) => scores[b.id] - scores[a.id]);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const topScore = scores[winner.id];
  const matchPercent = Math.min(99, Math.max(76, Math.round(74 + (topScore / 145) * 24)));

  return {
    hero: winner,
    matchPercent,
    reasons: [
      `${input.totalStars.toLocaleString()} stars · ${input.publicRepos} public repos`,
      `Primary stack: ${input.topLang ?? "Polyglot"} (${input.languageCount} languages)`,
      streak > 0
        ? `${streak}-day best streak · since ${input.joinedYear}`
        : `Building on GitHub since ${input.joinedYear}`,
    ],
    runnerUpName: runnerUp.name,
    source: "local",
  };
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
    `${lang} is doing ALL the superhero lifting while the other ${Math.max(0, input.languageCount - 1)} languages ride the bench.`,
    `${input.totalStars.toLocaleString()} stars total — Thanos could snap half away and somehow your side project's lone star would survive.`,
    `Even ${input.hero.name} wouldn't push straight to main inside ${repo} with the commit message "fix".`,
    `${input.followers.toLocaleString()} followers watching you pretend you didn't just Google a basic regex for 15 minutes.`,
  ];

  const hypeLines = [
    `AVENGERS ASSEMBLE! @${input.username} officially unlocked ${input.hero.name} (${input.hero.codename}) status!`,
    `${input.totalStars.toLocaleString()} stars earned by shipping real ${lang} work — zero Infinity Stones required.`,
    `${repo} hits with main-character energy. That's a certified headliner project.`,
    `${input.languageCount} ${input.languageCount === 1 ? "language" : "languages"} unlocked across ${input.publicRepos} public repos. Pure ${input.hero.superpower}.`,
    `${input.followers.toLocaleString()} developers chose to follow your arc. Suit up and keep shipping.`,
  ];

  return { roastLines, hypeLines };
}
