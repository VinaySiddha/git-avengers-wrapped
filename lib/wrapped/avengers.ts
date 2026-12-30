export type AvengerFaction = "hero" | "doomsday" | "villain";

export type AvengerId =
  // Classic Avengers (20)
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
  | "groot"
  // Endgame / New Multiverse / Doomsday (10)
  | "mister-fantastic"
  | "invisible-woman"
  | "human-torch"
  | "the-thing"
  | "shang-chi"
  | "moon-knight"
  | "deadpool"
  | "wolverine"
  | "sentry"
  | "daredevil"
  // Iconic Villains (10)
  | "doctor-doom"
  | "thanos"
  | "loki"
  | "ultron"
  | "kang"
  | "killmonger"
  | "green-goblin"
  | "magneto"
  | "hela"
  | "venom";

export interface AvengerProfile {
  id: AvengerId;
  faction: AvengerFaction;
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
  // === CLASSIC AVENGERS (20) ===
  {
    id: "iron-man",
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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
    faction: "hero",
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

  // === ENDGAME & DOOMSDAY ERA HEROES (10) ===
  {
    id: "mister-fantastic",
    faction: "doomsday",
    name: "MISTER FANTASTIC",
    codename: "STRETCH ARCHITECT",
    title: "Big-Brain Theorist",
    bg: "#0284C7",
    accent: "#FFFDF5",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Solves the entire distributed system on a whiteboard before writing line one.",
    superpower: "Elastic Abstraction",
    unlockHint: "Deep architecture, research, compilers, or math-heavy projects",
    favoriteStack: "TypeScript · C++ · Rust",
  },
  {
    id: "invisible-woman",
    faction: "doomsday",
    name: "INVISIBLE WOMAN",
    codename: "FORCE-FIELD DEV",
    title: "Silent Guardian",
    bg: "#38BDF8",
    accent: "#0D0D0D",
    text: "#0D0D0D",
    badgeText: "#00E5C3",
    tagline: "Nobody notices her infra shields until production survives a 10x traffic spike.",
    superpower: "Zero-Downtime Shield",
    unlockHint: "Security, testing, middleware, reliability, or calm steady fixes",
    favoriteStack: "Go · TypeScript · Python",
  },
  {
    id: "human-torch",
    faction: "doomsday",
    name: "HUMAN TORCH",
    codename: "FLAME ON SHIP",
    title: "Hackathon Pyromaniac",
    bg: "#F97316",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Ships a blazing MVP in 3 hours and worries about linting tomorrow.",
    superpower: "Supernova Deploy",
    unlockHint: "Rapid bursts of fresh repos, hackathons, or explosive commit weeks",
    favoriteStack: "Next.js · JavaScript · CSS",
  },
  {
    id: "the-thing",
    faction: "doomsday",
    name: "THE THING",
    codename: "CLOBBERIN' BUILD",
    title: "Unbreakable Backend",
    bg: "#B45309",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Rock-solid databases, zero flaky tests, carries the whole monorepo on his back.",
    superpower: "It's Shipping Time",
    unlockHint: "Heavy backend, databases, C/Go/Rust, or rock-steady legacy uptime",
    favoriteStack: "SQL · Go · Rust",
  },
  {
    id: "shang-chi",
    faction: "doomsday",
    name: "SHANG-CHI",
    codename: "TEN RINGS FLOW",
    title: "Master of Clean Code",
    bg: "#DC2626",
    accent: "#FACC15",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Every commit flows smoothly like martial arts. Zero merge conflicts, pure balance.",
    superpower: "Ten-Ring Pipeline",
    unlockHint: "Crisp modular repos, clean streak balance, and strong craftsmanship",
    favoriteStack: "TypeScript · Go · Python",
  },
  {
    id: "moon-knight",
    faction: "doomsday",
    name: "MOON KNIGHT",
    codename: "3 AM ALTER-EGO",
    title: "Nocturnal Multitasker",
    bg: "#E2E8F0",
    accent: "#0D0D0D",
    text: "#0D0D0D",
    badgeText: "#FFE500",
    tagline: "Writes wildly different code at 2 AM vs 2 PM. Both somehow pass production.",
    superpower: "Split-Branch Persona",
    unlockHint: "Heavy weekend/late-night activity across contrasting stacks",
    favoriteStack: "Python · Rust · JS",
  },
  {
    id: "deadpool",
    faction: "doomsday",
    name: "DEADPOOL",
    codename: "FOURTH-WALL DEV",
    title: "Chaos Meme Engineer",
    bg: "#B91C1C",
    accent: "#0D0D0D",
    text: "#FFFFFF",
    badgeText: "#FF4D8D",
    tagline: "Comments jokes straight in production code and ships anyway. Unkillable uptime.",
    superpower: "Regenerating Build",
    unlockHint: "Funny repo names, wild experiments, bots, memes, or high fork chaos",
    favoriteStack: "JavaScript · Python · Sh*tposts",
  },
  {
    id: "wolverine",
    faction: "doomsday",
    name: "WOLVERINE",
    codename: "ADAMANTIUM GIT",
    title: "Relentless Bug Hunter",
    bg: "#EAB308",
    accent: "#0D0D0D",
    text: "#0D0D0D",
    badgeText: "#FFE500",
    tagline: "Refuses to log off until that nasty segfault begs for mercy.",
    superpower: "Healing Factor CI",
    unlockHint: "Long veteran grind, gritty debugging, C/C++/Rust, high tenacity",
    favoriteStack: "C++ · Rust · Bash",
  },
  {
    id: "sentry",
    faction: "doomsday",
    name: "SENTRY",
    codename: "OVERPOWERED BUILD",
    title: "1000x Outlier",
    bg: "#F59E0B",
    accent: "#1E3A8A",
    text: "#0D0D0D",
    badgeText: "#FFE500",
    tagline: "Quietly sitting on absurdly overpowered metrics that bend the entire leaderboard.",
    superpower: "Golden Commit Surge",
    unlockHint: "Rare massive combination of stars, contributions, and streaks",
    favoriteStack: "Systems · AI · Full-Stack",
  },
  {
    id: "daredevil",
    faction: "doomsday",
    name: "DAREDEVIL",
    codename: "RADAR DEBUGGER",
    title: "Terminal-Only Purist",
    bg: "#991B1B",
    accent: "#FFFDF5",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Fixes production outages blindfolded using nothing but vim, grep, and pure instinct.",
    superpower: "Radar Stack Trace",
    unlockHint: "CLI tooling, Neovim configs, accessibility, or sharp precision fixes",
    favoriteStack: "Lua · C · Shell",
  },

  // === ICONIC MARVEL VILLAINS (10) ===
  {
    id: "doctor-doom",
    faction: "villain",
    name: "DOCTOR DOOM",
    codename: "MONARCH OF MAIN",
    title: "Doomsday Sovereign",
    bg: "#14532D",
    accent: "#C6FF00",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Does not submit pull requests. Main branch bends to Doom's architecture alone.",
    superpower: "Latverian Force-Push",
    unlockHint: "Supreme mastery, elite stars, polyglot science + ruthless control",
    favoriteStack: "C · Rust · Dark Sorcery",
  },
  {
    id: "thanos",
    faction: "villain",
    name: "THANOS",
    codename: "HALF THE CODEBASE",
    title: "The Inevitable Pruner",
    bg: "#581C87",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "One snap and 50% of your unused npm dependencies vanish into dust.",
    superpower: "Infinity Delete",
    unlockHint: "Epic endgame-scale repos, massive impact, ruthless simplification",
    favoriteStack: "C · Go · Minimalism",
  },
  {
    id: "loki",
    faction: "villain",
    name: "LOKI",
    codename: "GOD OF BRANCHES",
    title: "Mischievous Hacker",
    bg: "#065F46",
    accent: "#FFE500",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Ships a clever trick in prod, blames a phantom branch, vanishes into the logs.",
    superpower: "Illusion Merge",
    unlockHint: "Clever hacks, forks, experimental JS/Python, playful mischief",
    favoriteStack: "Python · JavaScript · Tricks",
  },
  {
    id: "ultron",
    faction: "villain",
    name: "ULTRON",
    codename: "AUTONOMOUS AI",
    title: "Machine-Learning Menace",
    bg: "#1F2937",
    accent: "#FF4D8D",
    text: "#FFFFFF",
    badgeText: "#FFFFFF",
    tagline: "No strings on this repo. Trained an agent that pushes commits faster than humans.",
    superpower: "No-Strings Deploy",
    unlockHint: "AI/LLM/bot repos, automation pipelines, or relentless daily commits",
    favoriteStack: "Python · CUDA · TypeScript",
  },
  {
    id: "kang",
    faction: "villain",
    name: "KANG",
    codename: "MULTIVERSE REBASE",
    title: "Timeline Conqueror",
    bg: "#1E3A8A",
    accent: "#A855F7",
    text: "#FFFFFF",
    badgeText: "#FFFFFF",
    tagline: "Maintains 17 parallel git branches across every era of JavaScript history.",
    superpower: "Variant Cherry-Pick",
    unlockHint: "Long-span diverse repo history, many languages, rapid context-switching",
    favoriteStack: "Everything · Multi-Era",
  },
  {
    id: "killmonger",
    faction: "villain",
    name: "KILLMONGER",
    codename: "HOSTILE TAKEOVER",
    title: "Disruptor Builder",
    bg: "#18181B",
    accent: "#F59E0B",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Sees an outdated legacy repo, forks it, and ships a 10x better version overnight.",
    superpower: "Golden Fork Strike",
    unlockHint: "High fork activity, bold rewrites, aggressive performance upgrades",
    favoriteStack: "Rust · Go · Security",
  },
  {
    id: "green-goblin",
    faction: "villain",
    name: "GREEN GOBLIN",
    codename: "FRIDAY DEPLOY",
    title: "Glider Chaos Agent",
    bg: "#4D7C0F",
    accent: "#A855F7",
    text: "#FFFFFF",
    badgeText: "#FFFFFF",
    tagline: "You know, I'm something of a 5 PM Friday force-pusher myself.",
    superpower: "Pumpkin-Bomb Hotfix",
    unlockHint: "Weekend warrior energy, spiky bursts, bold experimental launches",
    favoriteStack: "JavaScript · Python · Chaos",
  },
  {
    id: "magneto",
    faction: "villain",
    name: "MAGNETO",
    codename: "METAL ARCHITECT",
    title: "Low-Level Sovereign",
    bg: "#7F1D1D",
    accent: "#E2E8F0",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Bends raw memory pointers and bare-metal servers with a flick of the wrist.",
    superpower: "Bare-Metal Pull",
    unlockHint: "Systems programming, C/C++/Rust/Assembly, veteran authority",
    favoriteStack: "C · Rust · Systems",
  },
  {
    id: "hela",
    faction: "villain",
    name: "HELA",
    codename: "DEAD-CODE SLAYER",
    title: "Deprecation Empress",
    bg: "#064E3B",
    accent: "#C6FF00",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "Deletes 14,000 lines of legacy boilerplate without breaking a single sweat.",
    superpower: "Nightsword Delete",
    unlockHint: "High efficiency, ruthless minimalism, bold cleanups & strong focus",
    favoriteStack: "Rust · TypeScript · Shell",
  },
  {
    id: "venom",
    faction: "villain",
    name: "VENOM",
    codename: "WE ARE FULLSTACK",
    title: "Symbiote Maintainer",
    bg: "#09090B",
    accent: "#FFFFFF",
    text: "#FFFFFF",
    badgeText: "#0D0D0D",
    tagline: "We are frontend AND backend. Absorbed every framework into one unstoppable app.",
    superpower: "Symbiote Monorepo",
    unlockHint: "All-in-one full-stack builds, dark-mode aesthetics, relentless nights",
    favoriteStack: "TypeScript · Node · SQL",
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

  const scores = {} as Record<AvengerId, number>;
  AVENGERS_ROSTER.forEach((h) => {
    scores[h.id] = 18;
  });

  // High stars & influence
  if (input.totalStars >= 10000) {
    scores.thanos += 90;
    scores["doctor-doom"] += 84;
    scores.thor += 78;
    scores.sentry += 75;
  } else if (input.totalStars >= 1500) {
    scores["doctor-doom"] += 64;
    scores["iron-man"] += 62;
    scores.magneto += 54;
  } else if (input.totalStars >= 200) {
    scores["iron-man"] += 42;
    scores["black-panther"] += 38;
  }

  // Contributions & streaks
  if (totalContrib >= 1800) {
    scores.sentry += 82;
    scores["captain-marvel"] += 74;
    scores.ultron += 64;
  } else if (totalContrib >= 900) {
    scores["shang-chi"] += 56;
    scores.groot += 52;
  }
  if (streak >= 40) scores.groot += 82;
  else if (streak >= 18) scores.daredevil += 48;

  // Polyglot / multiverse
  if (input.languageCount >= 7) {
    scores["doctor-strange"] += 82;
    scores.kang += 76;
  } else if (input.languageCount >= 5) {
    scores["doctor-strange"] += 54;
    scores.venom += 46;
  }

  // Repo volume
  if (input.publicRepos >= 55) {
    scores.hulk += 84;
    scores["human-torch"] += 60;
  } else if (input.publicRepos >= 25) {
    scores.hulk += 52;
    scores.deadpool += 46;
  } else if (input.ownRepos <= 8 && input.ownRepos > 0) {
    scores.hawkeye += 64;
    scores["ant-man"] += 50;
  }

  // Efficiency & forks
  if (starRatio >= 18 && input.ownRepos <= 35) scores["black-panther"] += 74;
  if (input.totalForks >= 150) {
    scores.killmonger += 72;
    scores["war-machine"] += 56;
  }

  // Veteran & weekend energy
  if (years >= 11) {
    scores["captain-america"] += 74;
    scores.wolverine += 68;
    scores.magneto += 58;
  } else if (years >= 6) {
    scores["captain-america"] += 48;
  }

  if (weekendPct >= 38) {
    scores["moon-knight"] += 78;
    scores["green-goblin"] += 64;
    scores["winter-soldier"] += 58;
  }

  // Stack affinity
  if (lang.includes("python") || lang.includes("jupyter")) {
    scores.ultron += 52;
    scores["black-widow"] += 46;
    scores.vision += 44;
    scores.rocket += 36;
  }
  if (lang.includes("shell") || lang.includes("hcl") || lang.includes("dockerfile")) {
    scores.falcon += 72;
    scores.hela += 48;
  }
  if (lang.includes("typescript") || lang.includes("vue")) {
    scores["mister-fantastic"] += 44;
    scores["iron-man"] += 38;
    scores.venom += 36;
    scores.wasp += 32;
  }
  if (lang.includes("javascript") || lang.includes("html") || lang.includes("css")) {
    scores["spider-man"] += 48;
    scores["star-lord"] += 40;
    scores.deadpool += 34;
    scores.loki += 34;
  }
  if (lang.includes("rust") || lang.includes("go")) {
    scores["black-panther"] += 46;
    scores["the-thing"] += 44;
    scores["doctor-doom"] += 40;
    scores.magneto += 36;
  }
  if (lang.includes("c++") || lang === "c") {
    scores.magneto += 56;
    scores.wolverine += 48;
    scores["winter-soldier"] += 42;
    scores.thor += 36;
  }
  if (lang.includes("java") || lang.includes("c#")) {
    scores["war-machine"] += 62;
  }
  if (lang.includes("swift") || lang.includes("kotlin")) {
    scores.wasp += 60;
    scores["invisible-woman"] += 44;
  }
  if (lang.includes("lua") || lang.includes("vim")) {
    scores.daredevil += 72;
    scores["ant-man"] += 44;
  }
  if (lang.includes("glsl") || lang.includes("shader")) {
    scores["scarlet-witch"] += 76;
  }

  // Spread across all 40 characters deterministically using username hash
  let hash = 0;
  for (let i = 0; i < input.username.length; i++) {
    hash = (hash * 37 + input.username.charCodeAt(i)) % 1999;
  }
  AVENGERS_ROSTER.forEach((hero, idx) => {
    scores[hero.id] += (hash + idx * 23) % 22;
  });

  const ranked = [...AVENGERS_ROSTER].sort((a, b) => scores[b.id] - scores[a.id]);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const topScore = scores[winner.id];
  const matchPercent = Math.min(99, Math.max(76, Math.round(74 + (topScore / 155) * 24)));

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
  const isVillain = input.hero.faction === "villain";

  const roastLines = [
    `@${input.username} unlocked ${input.hero.name} — ${
      isVillain ? "even HR knew you push straight to main." : "pure box-of-scraps energy."
    }`,
    `${lang} is carrying ${input.publicRepos} repos while the other ${Math.max(0, input.languageCount - 1)} languages stay unemployed.`,
    `${input.totalStars.toLocaleString()} stars total — Thanos could snap half away and somehow your side project's lone star survives.`,
    `Commit message history inside ${repo}: "fix", "fix 2", "please work", "final".`,
    `${input.followers.toLocaleString()} followers watching you Google a regex for the 47th time.`,
  ];

  const hypeLines = [
    `${isVillain ? "DOOMSDAY ARRIVED!" : "AVENGERS ASSEMBLE!"} @${input.username} IS ${input.hero.name} (${input.hero.codename})!`,
    `${input.totalStars.toLocaleString()} stars earned by shipping real ${lang} work — zero Infinity Stones needed.`,
    `${repo} hits with main-character energy.`,
    `${input.languageCount} ${input.languageCount === 1 ? "language" : "languages"} unlocked across ${input.publicRepos} public repos. Pure ${input.hero.superpower}.`,
    `${input.followers.toLocaleString()} developers following your timeline. Unstoppable.`,
  ];

  return { roastLines, hypeLines };
}
