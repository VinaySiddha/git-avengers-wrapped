import type { AvengerProfile } from "./avengers";
import { formatShortDate } from "./contributions";
import type {
  CodingStory,
  ContributionSummary,
  EvolutionQuarter,
  LanguageSlice,
  MonthlyActivityPoint,
  TopRepoItem,
} from "./types";

const FULL_MONTHS: Record<string, string> = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  May: "May",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
};

function findLongestStreakRange(days: ContributionSummary["days"]): {
  startDate: string | null;
  endDate: string | null;
} {
  let bestLen = 0;
  let bestStart: string | null = null;
  let bestEnd: string | null = null;
  let curLen = 0;
  let curStart: string | null = null;

  for (const d of days) {
    if (d.count > 0) {
      if (curLen === 0) curStart = d.date;
      curLen += 1;
      if (curLen > bestLen) {
        bestLen = curLen;
        bestStart = curStart;
        bestEnd = d.date;
      }
    } else {
      curLen = 0;
      curStart = null;
    }
  }
  return { startDate: bestStart, endDate: bestEnd };
}

function formatCompactRange(start: string | null, end: string | null): string {
  if (!start || !end) return "";
  const s = new Date(`${start}T12:00:00Z`);
  const e = new Date(`${end}T12:00:00Z`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return "";
  const fmt = (dt: Date) =>
    dt.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  return start === end ? fmt(s) : `${fmt(s)} → ${fmt(e)}`;
}

export function buildCodingStory(input: {
  username: string;
  hero: AvengerProfile;
  contributions: ContributionSummary;
  monthly: MonthlyActivityPoint[];
  chartKey: "commits" | "reposUpdated";
  languages: LanguageSlice[];
  topRepos: TopRepoItem[];
  mostRecentRepo: TopRepoItem | null;
  publicRepos: number;
  totalStars: number;
  joinedYear: number;
}): CodingStory {
  const { contributions, monthly, chartKey, languages, hero } = input;
  const hasDaily = contributions.totalContributions > 0 && contributions.days.length > 0;
  const unit = hasDaily ? "contributions" : "repo pushes";

  // 1. Most Productive Month
  const peak = monthly.reduce((b, m) => (m[chartKey] > b[chartKey] ? m : b), monthly[0]);
  const totalMonthly = monthly.reduce((s, m) => s + m[chartKey], 0);
  const peakVal = peak?.[chartKey] ?? 0;
  const peakFull = FULL_MONTHS[peak?.month ?? "Jan"] ?? peak?.month ?? "This year";
  const sharePct = totalMonthly > 0 ? Math.round((peakVal / totalMonthly) * 100) : 0;

  const monthNarrative =
    peakVal > 0
      ? `In ${peakFull}, something clicked. You delivered ${peakVal.toLocaleString()} ${unit} — ${sharePct}% of your entire year in one unstoppable wave.`
      : `A calm year waiting for its spark. One great commit can ignite the next peak month.`;

  // 2. Longest Coding Streak
  const range = findLongestStreakRange(contributions.days);
  const rangeLabel = formatCompactRange(range.startDate, range.endDate);
  const streakDays = contributions.longestStreak;

  const streakNarrative =
    streakDays >= 30
      ? `${streakDays} straight days${rangeLabel ? ` (${rangeLabel})` : ""}. You didn't wait for inspiration — you built discipline.`
      : streakDays >= 10
        ? `${streakDays} consecutive days${rangeLabel ? ` (${rangeLabel})` : ""}. When you locked in, nothing could break your flow.`
        : streakDays > 1
          ? `${streakDays} days in a row${rangeLabel ? ` (${rangeLabel})` : ""}. Short bursts, real momentum — every streak starts somewhere.`
          : `Every great streak starts with Day 1. Your next unforgettable run is one commit away.`;

  // 3. Favourite Programming Language
  const fav = languages[0];
  const favName = fav?.name ?? "Polyglot";
  const favNarrative = fav
    ? `${fav.percentage}% of your stack belonged to ${fav.name} across ${fav.count} ${
        fav.count === 1 ? "repo" : "repos"
      } — your creative mother tongue when ideas turned into reality.`
    : `You refuse to be boxed into one language. Pure open-canvas builder energy.`;

  // 4. Most Active Repository
  const mainRepo = input.mostRecentRepo ?? input.topRepos[0] ?? null;
  const repoNarrative = mainRepo
    ? `Whenever you opened your laptop, your story circled back to ${mainRepo.name}${
        mainRepo.stars > 0 ? ` — earning ${mainRepo.stars.toLocaleString()} stars` : ""
      }${mainRepo.language ? ` in ${mainRepo.language}` : ""}.`
    : `Your signature repository is still loading into the multiverse. Ship something unforgettable.`;

  // 5. Developer Personality
  const years = Math.max(0, new Date().getFullYear() - input.joinedYear);
  const traits: string[] = [];
  if (contributions.weekendSharePct >= 34) traits.push("Weekend Warrior");
  else if (contributions.busiestWeekday !== "—") traits.push(`${contributions.busiestWeekday} Sprinter`);
  if (languages.length >= 5) traits.push("Polyglot");
  else if (fav) traits.push(`${fav.name} Loyalist`);
  if (contributions.longestStreak >= 20) traits.push("Streak Machine");
  else if (input.publicRepos >= 25) traits.push("Rapid Prototyper");
  else traits.push("Focused Craft");
  if (years >= 5) traits.push(`${years}yr Veteran`);

  const personalityTitle =
    contributions.weekendSharePct >= 36
      ? "The After-Hours Creator"
      : contributions.longestStreak >= 30
        ? "The Relentless Builder"
        : languages.length >= 5
          ? "The Curious Explorer"
          : input.totalStars >= 500
            ? "The Signal Maker"
            : "The Momentum Maker";

  const personalityNarrative = `You code like ${hero.name} — ${
    contributions.weekendSharePct >= 34
      ? `${contributions.weekendSharePct}% of your energy struck on weekends when the noise disappeared.`
      : `steady, deliberate, and turning small daily commits into real momentum.`
  }`;

  // 6. Coding Evolution Throughout the Year (Q1 → Q4)
  const qDefs: Array<{ quarter: EvolutionQuarter["quarter"]; months: string; idxs: number[]; color: string }> = [
    { quarter: "Q1", months: "Jan–Mar", idxs: [0, 1, 2], color: "#00E5C3" },
    { quarter: "Q2", months: "Apr–Jun", idxs: [3, 4, 5], color: "#C6FF00" },
    { quarter: "Q3", months: "Jul–Sep", idxs: [6, 7, 8], color: "#FFE500" },
    { quarter: "Q4", months: "Oct–Dec", idxs: [9, 10, 11], color: "#FF4D8D" },
  ];

  const qTotals = qDefs.map((q) =>
    q.idxs.reduce((sum, idx) => sum + (monthly[idx]?.[chartKey] ?? 0), 0)
  );
  const maxQ = Math.max(...qTotals, 1);
  const peakQIdx = qTotals.indexOf(Math.max(...qTotals));

  const quarters: EvolutionQuarter[] = qDefs.map((q, idx) => {
    const val = qTotals[idx];
    const prevVal = idx > 0 ? qTotals[idx - 1] : val;
    const isPeak = idx === peakQIdx && val > 0;

    let chapterTitle = "QUIET CHAPTER";
    let line = "Pausing, learning, reloading.";
    if (isPeak) {
      chapterTitle = "PEAK ARC";
      line = `Your loudest chapter — ${val.toLocaleString()} ${unit}.`;
    } else if (idx === 0 && val > 0) {
      chapterTitle = "THE SPARK";
      line = `Set the tone with ${val.toLocaleString()} ${unit}.`;
    } else if (val > prevVal * 1.2 && val > 0) {
      chapterTitle = "LEVEL UP";
      line = `Surged forward to ${val.toLocaleString()} ${unit}.`;
    } else if (idx === 3 && val > 0) {
      chapterTitle = "FINAL SPRINT";
      line = `Closed the year with ${val.toLocaleString()} ${unit}.`;
    } else if (val > 0) {
      chapterTitle = "FINDING FLOW";
      line = `Kept the rhythm alive (${val.toLocaleString()}).`;
    }

    return {
      quarter: q.quarter,
      months: q.months,
      value: val,
      chapterTitle,
      line,
      color: q.color,
      pct: val > 0 ? Math.max(16, Math.round((val / maxQ) * 100)) : 8,
    };
  });

  const firstHalf = qTotals[0] + qTotals[1];
  const secondHalf = qTotals[2] + qTotals[3];
  const arcLabel =
    secondHalf > firstHalf * 1.35
      ? "RISING ARC"
      : firstHalf > secondHalf * 1.35
        ? "FAST START"
        : "RELENTLESS";

  const evolutionSummary =
    arcLabel === "RISING ARC"
      ? `You grew stronger as the year unfolded — finishing ${secondHalf.toLocaleString()} ${unit} in the second half vs ${firstHalf.toLocaleString()} early on.`
      : arcLabel === "FAST START"
        ? `You burst out of the gate with ${firstHalf.toLocaleString()} ${unit} in the first half, then shifted into focused refinement.`
        : `Consistent from start to finish — a rare rhythm that compounds quietly over time.`;

  const introLine = contributions.bestDay
    ? `From ${formatShortDate(contributions.bestDay.date)} to every quiet late-night commit — here is your story.`
    : `Every repository started with a blank file. Here is how your year evolved.`;

  return {
    introLine,
    mostProductiveMonth: {
      month: peakFull,
      value: peakVal,
      sharePct,
      unit,
      narrative: monthNarrative,
    },
    longestStreak: {
      days: streakDays,
      startDate: range.startDate,
      endDate: range.endDate,
      narrative: streakNarrative,
    },
    favoriteLanguage: {
      name: favName,
      repoCount: fav?.count ?? 0,
      sharePct: fav?.percentage ?? 0,
      narrative: favNarrative,
    },
    mostActiveRepo: {
      name: mainRepo?.name ?? "—",
      language: mainRepo?.language ?? null,
      stars: mainRepo?.stars ?? 0,
      url: mainRepo?.url ?? null,
      narrative: repoNarrative,
    },
    developerPersonality: {
      title: personalityTitle,
      traits: traits.slice(0, 3),
      narrative: personalityNarrative,
    },
    evolution: {
      arcLabel,
      summary: evolutionSummary,
      quarters,
    },
  };
}
