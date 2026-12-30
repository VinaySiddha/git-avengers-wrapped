import { AVENGERS_ROSTER, getAvengerById, type AvengerMatch } from "./avengers";

interface GeminiAssignmentInput {
  username: string;
  displayName: string;
  bio: string | null;
  publicRepos: number;
  ownRepos: number;
  totalStars: number;
  totalForks: number;
  followers: number;
  joinedYear: number;
  topLang: string | null;
  languageCount: number;
  totalContributions: number;
  activeDays: number;
  longestStreak: number;
  busiestWeekday: string;
  weekendSharePct: number;
  topRepos: Array<{ name: string; description: string | null; language: string | null; stars: number }>;
}

interface GeminiResult {
  match: AvengerMatch;
  headline: string;
  roastLines: string[];
  hypeLines: string[];
}

interface RawGeminiPayload {
  heroId?: string;
  runnerUpId?: string;
  matchPercent?: number;
  headline?: string;
  reasons?: string[];
  roastLines?: string[];
  hypeLines?: string[];
}

function cleanStringArray(arr: unknown, min: number, max: number): string[] {
  if (!Array.isArray(arr)) return [];
  const cleaned = arr
    .filter((v): v is string => typeof v === "string")
    .map((s) => s.trim())
    .filter((s) => s.length > 4 && s.length < 220)
    .slice(0, max);
  return cleaned.length >= min ? cleaned : [];
}

/**
 * Server-only dynamic Avengers assignment using Gemini 2.5 Flash.
 * Returns null cleanly when GEMINI_API_KEY is unset, rate-limited, or times out.
 */
export async function assignAvengerWithGemini(
  input: GeminiAssignmentInput
): Promise<GeminiResult | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY") return null;

  const rosterSummary = AVENGERS_ROSTER.map(
    (h) => `${h.id} (${h.name}: ${h.title} — ${h.unlockHint})`
  ).join("\n");

  const repoSummary = input.topRepos
    .map((r) => `${r.name} [${r.language ?? "mixed"}, ${r.stars}★]${r.description ? `: ${r.description}` : ""}`)
    .join(" | ");

  const prompt = `You are casting a GitHub developer as the PERFECT Avengers character from this exact list of 20 heroes:
${rosterSummary}

Developer profile:
- Username: @${input.username}
- Display name: ${input.displayName}
- Bio: ${input.bio || "none"}
- Joined GitHub: ${input.joinedYear}
- Public repos: ${input.publicRepos} (${input.ownRepos} original)
- Total stars: ${input.totalStars} | Forks: ${input.totalForks} | Followers: ${input.followers}
- Primary language: ${input.topLang || "mixed"} (${input.languageCount} languages total)
- Contributions (last year): ${input.totalContributions} | Active days: ${input.activeDays} | Longest streak: ${input.longestStreak} days
- Busiest weekday: ${input.busiestWeekday} | Weekend share: ${input.weekendSharePct}%
- Top repos: ${repoSummary || "none"}

Be genuinely creative and use ALL 20 heroes across different developer archetypes (don't default to Iron Man every time!). Reference the developer's actual repo names, languages, stars, streak, or bio.

Return ONLY valid JSON matching this schema:
{
  "heroId": "one exact id from the 20 heroes list",
  "runnerUpId": "a different exact id from the 20 heroes list",
  "matchPercent": 78 to 99 integer,
  "headline": "punchy 1-line max 14 words custom tagline",
  "reasons": ["3 short sharp reasons citing their real stats/repos"],
  "roastLines": ["5 funny savage Avenger-themed developer roasts citing their real stats/repos"],
  "hypeLines": ["5 hype Avenger-themed compliments citing their real stats/repos"]
}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.9,
            maxOutputTokens: 700,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!res.ok) return null;

    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const parsed = JSON.parse(rawText) as RawGeminiPayload;
    const hero = getAvengerById(parsed.heroId);
    if (!hero) return null;

    const runnerUp =
      getAvengerById(parsed.runnerUpId) ??
      AVENGERS_ROSTER.find((h) => h.id !== hero.id)!;

    const reasons = cleanStringArray(parsed.reasons, 2, 3);
    const roastLines = cleanStringArray(parsed.roastLines, 3, 5);
    const hypeLines = cleanStringArray(parsed.hypeLines, 3, 5);
    if (!reasons.length || !roastLines.length || !hypeLines.length) return null;

    const pct =
      typeof parsed.matchPercent === "number" && Number.isFinite(parsed.matchPercent)
        ? Math.min(99, Math.max(76, Math.round(parsed.matchPercent)))
        : 92;

    const headline =
      typeof parsed.headline === "string" && parsed.headline.trim().length > 4
        ? parsed.headline.trim().slice(0, 120)
        : hero.tagline;

    return {
      match: {
        hero,
        matchPercent: pct,
        reasons,
        runnerUpName: runnerUp.name,
        source: "gemini",
      },
      headline,
      roastLines,
      hypeLines,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}
