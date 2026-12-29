import type { ContributionSummary, DailyContribution, MonthlyActivityPoint } from "./types";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function summarizeDailyContributions(
  days: DailyContribution[],
  source: ContributionSummary["source"]
): ContributionSummary {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

  let totalContributions = 0;
  let activeDays = 0;
  let longestStreak = 0;
  let runningStreak = 0;
  let bestDay: { date: string; count: number } | null = null;
  let weekendContributions = 0;
  const weekdayTotals = new Array<number>(7).fill(0);

  for (const day of sorted) {
    totalContributions += day.count;
    if (day.count > 0) {
      activeDays += 1;
      runningStreak += 1;
      if (runningStreak > longestStreak) longestStreak = runningStreak;
      if (!bestDay || day.count > bestDay.count) {
        bestDay = { date: day.date, count: day.count };
      }
      const d = new Date(`${day.date}T12:00:00Z`);
      if (!Number.isNaN(d.getTime())) {
        const wd = d.getUTCDay();
        weekdayTotals[wd] += day.count;
        if (wd === 0 || wd === 6) weekendContributions += day.count;
      }
    } else {
      runningStreak = 0;
    }
  }

  // Current streak walking backwards (allow today to still be 0 if yesterday was active)
  let currentStreak = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (sorted[i].count > 0) {
      currentStreak += 1;
    } else if (i === sorted.length - 1) {
      continue;
    } else {
      break;
    }
  }

  let busiestIdx = 0;
  for (let i = 1; i < 7; i++) {
    if (weekdayTotals[i] > weekdayTotals[busiestIdx]) busiestIdx = i;
  }

  const weekendSharePct =
    totalContributions > 0
      ? Math.round((weekendContributions / totalContributions) * 100)
      : 0;

  return {
    source,
    totalContributions,
    activeDays,
    longestStreak,
    currentStreak,
    bestDay,
    busiestWeekday: totalContributions > 0 ? WEEKDAYS[busiestIdx] : "—",
    weekendSharePct,
    days: sorted,
  };
}

export function buildMonthlyFromDaily(
  days: DailyContribution[],
  repoMonthCounts: number[]
): MonthlyActivityPoint[] {
  const monthCommits = new Array<number>(12).fill(0);
  for (const day of days) {
    const d = new Date(`${day.date}T12:00:00Z`);
    if (!Number.isNaN(d.getTime())) {
      monthCommits[d.getUTCMonth()] += day.count;
    }
  }
  return MONTHS.map((month, idx) => ({
    month,
    commits: monthCommits[idx],
    reposUpdated: repoMonthCounts[idx] ?? 0,
  }));
}

export function formatShortDate(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function buildDeterministicDemoDays(year = 2026): DailyContribution[] {
  const result: DailyContribution[] = [];
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const month = d.getUTCMonth();
    const dow = d.getUTCDay();
    const isOctoberBoost = month === 9 ? 1.45 : 1;
    const isWeekend = dow === 0 || dow === 6;
    const chance = (isWeekend ? 0.56 : 0.78) * (month === 3 ? 0.72 : 1);
    let count = 0;
    if (rand() < chance) {
      count = Math.max(1, Math.round((rand() * 9 + 1) * isOctoberBoost));
      if (rand() > 0.9) count += Math.round(rand() * 8);
    }
    const level: 0 | 1 | 2 | 3 | 4 =
      count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
    result.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }
  return result;
}
