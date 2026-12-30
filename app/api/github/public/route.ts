import { NextResponse } from "next/server";
import { buildAvengerRoastAndHype, matchAvenger } from "@/lib/wrapped/avengers";
import { assignAvengerWithGemini } from "@/lib/wrapped/gemini";
import { buildCodingStory } from "@/lib/wrapped/story";
import {
  buildMonthlyFromDaily,
  formatShortDate,
  summarizeDailyContributions,
} from "@/lib/wrapped/contributions";
import { buildStickers, computePowerTier } from "@/lib/wrapped/scoring";
import type {
  DailyContribution,
  LanguageSlice,
  TopRepoItem,
  WrappedData,
} from "@/lib/wrapped/types";

const GITHUB_USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

const LANGUAGE_COLORS = [
  "#3B5BFF",
  "#FF4D8D",
  "#C6FF00",
  "#FF7A1A",
  "#00E5C3",
  "#FFE500",
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface GitHubRepoResponse {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

interface JogruberContributionResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

interface GitHubEventResponse {
  type: string;
  created_at: string;
  payload?: { size?: number; commits?: unknown[] };
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = 4000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

async function fetchDailyContributions(
  username: string,
  headers: HeadersInit
): Promise<{ source: "calendar" | "events" | "repos"; days: DailyContribution[] }> {
  // Primary: public 365-day GitHub contribution calendar endpoint
  try {
    const res = await fetchWithTimeout(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
        username
      )}?y=last`,
      { headers, next: { revalidate: 300 } },
      4000
    );
    if (res.ok) {
      const json = (await res.json()) as JogruberContributionResponse;
      if (Array.isArray(json.contributions) && json.contributions.length > 0) {
        const days: DailyContribution[] = json.contributions.map((entry) => ({
          date: entry.date,
          count: Number(entry.count) || 0,
          level: Math.min(4, Math.max(0, Number(entry.level) || 0)) as
            | 0
            | 1
            | 2
            | 3
            | 4,
        }));
        return { source: "calendar", days };
      }
    }
  } catch {
    // Fall back to GitHub public events API
  }

  // Fallback: GitHub public events (last ~90 days)
  try {
    const res = await fetchWithTimeout(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/events/public?per_page=100`,
      { headers, next: { revalidate: 300 } },
      4000
    );
    if (res.ok) {
      const events = (await res.json()) as GitHubEventResponse[];
      const map = new Map<string, number>();
      for (const ev of events) {
        const date = ev.created_at?.slice(0, 10);
        if (!date) continue;
        const weight =
          ev.type === "PushEvent"
            ? Math.max(1, ev.payload?.size ?? ev.payload?.commits?.length ?? 1)
            : 1;
        map.set(date, (map.get(date) ?? 0) + weight);
      }
      if (map.size > 0) {
        const days: DailyContribution[] = [];
        const today = new Date();
        for (let i = 89; i >= 0; i--) {
          const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
          const key = d.toISOString().slice(0, 10);
          const count = map.get(key) ?? 0;
          const level: 0 | 1 | 2 | 3 | 4 =
            count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
          days.push({ date: key, count, level });
        }
        return { source: "events", days };
      }
    }
  } catch {
    // Fall back to empty array
  }

  return { source: "repos", days: [] };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawUsername = searchParams.get("username")?.trim().replace(/^@/, "") || "";

  if (!GITHUB_USERNAME_REGEX.test(rawUsername)) {
    return NextResponse.json(
      { error: "Please provide a valid GitHub username." },
      { status: 400 }
    );
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "git-avengers-wrapped-studio",
  };

  try {
    const [userRes, reposRes, dailyResult] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(rawUsername)}`, {
        headers,
        next: { revalidate: 300 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(
          rawUsername
        )}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 300 },
        }
      ),
      fetchDailyContributions(rawUsername, headers),
    ]);

    if (userRes.status === 404) {
      return NextResponse.json(
        { error: `GitHub user "@${rawUsername}" not found.` },
        { status: 404 }
      );
    }

    if (userRes.status === 403 || reposRes.status === 403) {
      return NextResponse.json(
        {
          error:
            "GitHub public API rate limit hit. Wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: "Could not load public GitHub data right now." },
        { status: 502 }
      );
    }

    const user = (await userRes.json()) as GitHubUserResponse;
    const allRepos = (await reposRes.json()) as GitHubRepoResponse[];
    const ownRepos = allRepos.filter((r) => !r.fork);
    const activeRepos = ownRepos.length > 0 ? ownRepos : allRepos;

    const languageCounts = new Map<string, number>();
    let totalStars = 0;
    let totalForks = 0;
    const monthRepoCounts = new Array<number>(12).fill(0);
    const nowYear = new Date().getFullYear();

    for (const repo of activeRepos) {
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;

      if (repo.language) {
        languageCounts.set(
          repo.language,
          (languageCounts.get(repo.language) ?? 0) + 1
        );
      }

      const pushedDate = new Date(repo.pushed_at || repo.updated_at);
      if (!Number.isNaN(pushedDate.getTime())) {
        monthRepoCounts[pushedDate.getMonth()] += 1;
      }
    }

    const totalWithLang = Array.from(languageCounts.values()).reduce(
      (sum, v) => sum + v,
      0
    );
    const languages: LanguageSlice[] = Array.from(languageCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count], idx) => ({
        name,
        count,
        percentage:
          totalWithLang > 0 ? Math.round((count / totalWithLang) * 100) : 0,
        color: LANGUAGE_COLORS[idx % LANGUAGE_COLORS.length],
      }));

    const topLanguage = languages[0]?.name ?? null;
    const topRepos: TopRepoItem[] = [...activeRepos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 3)
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        url: r.html_url,
        updatedAt: r.pushed_at || r.updated_at,
      }));

    const contributions = summarizeDailyContributions(
      dailyResult.days,
      dailyResult.source
    );
    const hasDaily = contributions.days.length > 0 && contributions.totalContributions > 0;
    const monthly = buildMonthlyFromDaily(contributions.days, monthRepoCounts);

    const chartKey: "commits" | "reposUpdated" = hasDaily ? "commits" : "reposUpdated";
    const peakPoint = monthly.reduce(
      (best, m) => (m[chartKey] > best[chartKey] ? m : best),
      monthly[0]
    );

    const heatmap =
      contributions.days.length >= 84
        ? contributions.days.slice(-84).map((d) => d.level)
        : Array.from({ length: 84 }, (_, i) => {
            const m = Math.floor((i / 84) * 12);
            const maxR = Math.max(...monthRepoCounts, 1);
            const v = monthRepoCounts[m] ?? 0;
            return v === 0 ? 0 : Math.min(4, Math.ceil((v / maxR) * 4));
          });

    const joinedYear = new Date(user.created_at).getFullYear() || nowYear;
    const power = computePowerTier({
      publicRepos: user.public_repos,
      totalStars,
      totalForks,
      followers: user.followers,
      languageCount: languageCounts.size,
      commitsBonus: Math.min(900, Math.round(contributions.totalContributions * 0.45)),
    });

    const fallbackAvenger = matchAvenger({
      username: user.login,
      publicRepos: user.public_repos,
      ownRepos: ownRepos.length,
      totalStars,
      totalForks,
      followers: user.followers,
      languageCount: languageCounts.size,
      topLang: topLanguage,
      joinedYear,
      powerScore: power.score,
      longestStreak: contributions.longestStreak,
      weekendSharePct: contributions.weekendSharePct,
      totalContributions: contributions.totalContributions,
    });

    const fallbackCopy = buildAvengerRoastAndHype({
      username: user.login,
      hero: fallbackAvenger.hero,
      publicRepos: user.public_repos,
      totalStars,
      followers: user.followers,
      topLang: topLanguage,
      topRepoName: topRepos[0]?.name ?? null,
      languageCount: languageCounts.size,
    });

    // Dynamically assign from all 20 Avengers via Gemini AI when GEMINI_API_KEY is configured
    const geminiResult = await assignAvengerWithGemini({
      username: user.login,
      displayName: user.name || user.login,
      bio: user.bio,
      publicRepos: user.public_repos,
      ownRepos: ownRepos.length,
      totalStars,
      totalForks,
      followers: user.followers,
      joinedYear,
      topLang: topLanguage,
      languageCount: languageCounts.size,
      totalContributions: contributions.totalContributions,
      activeDays: contributions.activeDays,
      longestStreak: contributions.longestStreak,
      busiestWeekday: contributions.busiestWeekday,
      weekendSharePct: contributions.weekendSharePct,
      topRepos: topRepos.map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stars,
      })),
    });

    const mostRecentRepoRaw = [...activeRepos].sort(
      (a, b) =>
        new Date(b.pushed_at || b.updated_at).getTime() -
        new Date(a.pushed_at || a.updated_at).getTime()
    )[0];
    const mostRecentRepo: TopRepoItem | null = mostRecentRepoRaw
      ? {
          name: mostRecentRepoRaw.name,
          description: mostRecentRepoRaw.description,
          language: mostRecentRepoRaw.language,
          stars: mostRecentRepoRaw.stargazers_count,
          forks: mostRecentRepoRaw.forks_count,
          url: mostRecentRepoRaw.html_url,
          updatedAt: mostRecentRepoRaw.pushed_at || mostRecentRepoRaw.updated_at,
        }
      : null;

    const avenger = geminiResult?.match ?? fallbackAvenger;
    const headline = geminiResult?.headline ?? avenger.hero.tagline;
    const roastLines = geminiResult?.roastLines ?? fallbackCopy.roastLines;
    const hypeLines = geminiResult?.hypeLines ?? fallbackCopy.hypeLines;

    const baseStory = buildCodingStory({
      username: user.login,
      hero: avenger.hero,
      contributions,
      monthly,
      chartKey,
      languages,
      topRepos,
      mostRecentRepo,
      publicRepos: user.public_repos,
      totalStars,
      joinedYear,
    });

    const ov = geminiResult?.storyOverrides;
    const story = ov
      ? {
          introLine: ov.introLine ?? baseStory.introLine,
          mostProductiveMonth: {
            ...baseStory.mostProductiveMonth,
            narrative: ov.monthNarrative ?? baseStory.mostProductiveMonth.narrative,
          },
          longestStreak: {
            ...baseStory.longestStreak,
            narrative: ov.streakNarrative ?? baseStory.longestStreak.narrative,
          },
          favoriteLanguage: {
            ...baseStory.favoriteLanguage,
            narrative: ov.languageNarrative ?? baseStory.favoriteLanguage.narrative,
          },
          mostActiveRepo: {
            ...baseStory.mostActiveRepo,
            narrative: ov.repoNarrative ?? baseStory.mostActiveRepo.narrative,
          },
          developerPersonality: {
            ...baseStory.developerPersonality,
            narrative: ov.personalityNarrative ?? baseStory.developerPersonality.narrative,
          },
          evolution: {
            ...baseStory.evolution,
            summary: ov.evolutionSummary ?? baseStory.evolution.summary,
          },
        }
      : baseStory;

    const stickers = buildStickers({
      publicRepos: user.public_repos,
      totalStars,
      followers: user.followers,
      languageCount: languageCounts.size,
      joinedYear,
      topLang: topLanguage,
    });

    const data: WrappedData = {
      mode: "live-public",
      year: nowYear,
      displayName: user.name || user.login,
      username: user.login,
      avatarUrl: user.avatar_url,
      headline,
      archetype: avenger.hero.name,
      archetypeTagline: avenger.hero.superpower,
      bio: user.bio,
      avenger,
      power,
      contributions,
      story,
      stats: hasDaily
        ? {
            primaryValue: contributions.totalContributions,
            primaryLabel:
              contributions.source === "calendar"
                ? "Contributions"
                : "Recent actions",
            secondaryValue: contributions.activeDays,
            secondaryLabel: "Active days",
            tertiaryValue: contributions.longestStreak,
            tertiaryLabel: "Best streak",
            quaternaryValue: topLanguage ?? "—",
            quaternaryLabel: "Top stack",
          }
        : {
            primaryValue: user.public_repos,
            primaryLabel: "Public repos",
            secondaryValue: totalStars,
            secondaryLabel: "Total stars",
            tertiaryValue: user.followers,
            tertiaryLabel: "Followers",
            quaternaryValue: topLanguage ?? "—",
            quaternaryLabel: "Top stack",
          },
      battleStats: {
        publicRepos: user.public_repos,
        ownRepos: ownRepos.length,
        totalStars,
        totalForks,
        followers: user.followers,
        languageCount: languageCounts.size,
        joinedYear,
      },
      rhythm: {
        peakLabel:
          peakPoint[chartKey] > 0
            ? `${peakPoint.month.toUpperCase()} · ${peakPoint[chartKey]} ${
                hasDaily ? "CONTRIBUTIONS" : "REPOS"
              }`
            : `${MONTHS[0].toUpperCase()} · QUIET`,
        peakSubtitle: hasDaily ? "Peak shipping month" : "Peak push month",
        note:
          contributions.bestDay && hasDaily
            ? `Best day: ${formatShortDate(contributions.bestDay.date)} (${
                contributions.bestDay.count
              } contributions). Busiest weekday: ${contributions.busiestWeekday}.`
            : "Public repository push timestamps — zero login or private access required.",
        chartKey,
        monthly,
      },
      languages,
      topRepos,
      heatmap,
      highlights: [
        { label: "Total stars", value: totalStars.toLocaleString() },
        { label: "Public repos", value: String(user.public_repos) },
        {
          label: hasDaily ? "Best weekday" : "Own repos",
          value: hasDaily ? contributions.busiestWeekday : String(ownRepos.length),
        },
        {
          label: hasDaily ? "Weekend %" : "Since",
          value: hasDaily ? `${contributions.weekendSharePct}%` : String(joinedYear),
        },
      ],
      stickers,
      roastLines,
      hypeLines,
      disclaimer:
        contributions.source === "calendar"
          ? "Real public 365-day contribution calendar & GitHub profile fetched with zero login."
          : contributions.source === "events"
            ? "Recent public GitHub events (last 90 days) & repos fetched with zero login."
            : "Public GitHub profile & repositories fetched directly by username with zero login.",
    };

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Unable to reach GitHub right now." },
      { status: 502 }
    );
  }
}
