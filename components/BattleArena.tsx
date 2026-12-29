"use client";

import { useRef, useState } from "react";
import { AlertCircle, Crown, Loader2, Swords, Trophy } from "lucide-react";
import { launchBrutalConfetti } from "@/lib/confetti";
import { HeroEmblem } from "./HeroEmblem";
import { useSound } from "./SoundEngine";
import type { WrappedData } from "@/lib/wrapped/types";

interface RoundDef {
  label: string;
  getVal: (d: WrappedData) => number;
  format?: (n: number) => string;
}

const ROUNDS: RoundDef[] = [
  { label: "CONTRIBUTIONS", getVal: (d) => d.contributions.totalContributions },
  { label: "POWER SCORE", getVal: (d) => d.power.score, format: (n) => `${n.toLocaleString()} XP` },
  { label: "PUBLIC REPOS", getVal: (d) => d.battleStats.publicRepos },
  { label: "TOTAL STARS", getVal: (d) => d.battleStats.totalStars },
  { label: "FOLLOWERS", getVal: (d) => d.battleStats.followers },
  { label: "LANGUAGES", getVal: (d) => d.battleStats.languageCount },
];

const PRESETS: [string, string][] = [
  ["torvalds", "gaearon"],
  ["yyx990803", "sindresorhus"],
];

export function BattleArena() {
  const [leftInput, setLeftInput] = useState("torvalds");
  const [rightInput, setRightInput] = useState("gaearon");
  const [leftData, setLeftData] = useState<WrappedData | null>(null);
  const [rightData, setRightData] = useState<WrappedData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const { playStamp, playFanfare } = useSound();

  const fetchFighter = async (handle: string): Promise<WrappedData> => {
    const clean = handle.trim().replace(/^@/, "");
    const res = await fetch(`/api/github/public?username=${encodeURIComponent(clean)}`);
    const body = (await res.json()) as WrappedData & { error?: string };
    if (!res.ok) throw new Error(body.error || `Could not load @${clean}`);
    return body;
  };

  const runBattle = async (a = leftInput, b = rightInput) => {
    if (!a.trim() || !b.trim()) return;
    setLoading(true);
    setError(null);
    playStamp();

    try {
      const [l, r] = await Promise.all([fetchFighter(a), fetchFighter(b)]);
      setLeftData(l);
      setRightData(r);
      playFanfare();
      launchBrutalConfetti(arenaRef.current);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Battle failed.");
    } finally {
      setLoading(false);
    }
  };

  let leftWins = 0;
  let rightWins = 0;
  if (leftData && rightData) {
    for (const rd of ROUNDS) {
      const lv = rd.getVal(leftData);
      const rv = rd.getVal(rightData);
      if (lv > rv) leftWins += 1;
      else if (rv > lv) rightWins += 1;
    }
  }

  const winner =
    leftData && rightData
      ? leftWins > rightWins
        ? "left"
        : rightWins > leftWins
          ? "right"
          : "tie"
      : null;

  return (
    <div ref={arenaRef}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runBattle();
        }}
        className="brut-card-lg rounded-2xl bg-white p-6"
      >
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <input
            type="text"
            value={leftInput}
            onChange={(e) => setLeftInput(e.target.value)}
            placeholder="github username"
            aria-label="Fighter 1 username"
            className="w-full rounded-xl border-[3px] border-ink bg-cream px-4 py-3 font-mono text-sm font-bold text-ink focus:bg-yellowPop/30 focus:outline-none"
          />

          <span className="mx-auto grid h-11 w-11 -rotate-6 place-items-center rounded-xl border-[3px] border-ink bg-pinkPop font-display text-sm font-extrabold text-white shadow-brut-sm">
            VS
          </span>

          <input
            type="text"
            value={rightInput}
            onChange={(e) => setRightInput(e.target.value)}
            placeholder="github username"
            aria-label="Fighter 2 username"
            className="w-full rounded-xl border-[3px] border-ink bg-cream px-4 py-3 font-mono text-sm font-bold text-ink focus:bg-limePop/30 focus:outline-none"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map(([a, b]) => (
              <button
                key={`${a}-${b}`}
                type="button"
                onClick={() => {
                  setLeftInput(a);
                  setRightInput(b);
                  void runBattle(a, b);
                }}
                className="rounded-md border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#0D0D0D] transition hover:bg-yellowPop"
              >
                {a} vs {b}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading || !leftInput.trim() || !rightInput.trim()}
            className="brut-btn inline-flex items-center gap-2 rounded-xl bg-limePop px-7 py-3 font-display text-sm font-extrabold uppercase tracking-wider text-ink disabled:opacity-60"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Swords size={16} strokeWidth={2.8} />}
            {loading ? "Loading..." : "Fight"}
          </button>
        </div>
      </form>

      {error ? (
        <div className="brut-card mt-6 flex items-center gap-2.5 rounded-xl bg-pinkPop px-5 py-3.5 text-sm font-bold text-white">
          <AlertCircle size={18} />
          {error}
        </div>
      ) : null}

      {leftData && rightData ? (
        <div className="mt-8 space-y-6 animate-card-pop">
          <div className="grid gap-4 md:grid-cols-2">
            <FighterCard data={leftData} isWinner={winner === "left"} wins={leftWins} />
            <FighterCard data={rightData} isWinner={winner === "right"} wins={rightWins} />
          </div>

          <div className="brut-card rounded-2xl bg-yellowPop px-6 py-4 text-center">
            <p className="inline-flex flex-wrap items-center justify-center gap-2 font-display text-2xl font-extrabold uppercase text-ink">
              <Trophy size={22} />
              {winner === "tie"
                ? `TIE ${leftWins} – ${rightWins}`
                : `${winner === "left" ? leftData.avenger.hero.name : rightData.avenger.hero.name} (@${winner === "left" ? leftData.username : rightData.username}) ${Math.max(leftWins, rightWins)} – ${Math.min(leftWins, rightWins)}`}
            </p>
          </div>

          <div className="brut-card rounded-2xl bg-white p-6">
            <div className="space-y-4">
              {ROUNDS.map((rd) => {
                const lv = rd.getVal(leftData);
                const rv = rd.getVal(rightData);
                const total = Math.max(lv + rv, 1);
                const leftPct = Math.round((lv / total) * 100);
                const rightPct = 100 - leftPct;
                const fmt = rd.format ?? ((n: number) => n.toLocaleString());
                return (
                  <div key={rd.label}>
                    <div className="mb-1 flex items-center justify-between font-mono text-xs font-bold">
                      <span className={lv > rv ? "text-ink" : "text-neutral-500"}>
                        {fmt(lv)} {lv > rv ? "★" : ""}
                      </span>
                      <span className="rounded border-2 border-ink bg-cream px-2 py-0.5 text-[10px] text-ink">
                        {rd.label}
                      </span>
                      <span className={rv > lv ? "text-ink" : "text-neutral-500"}>
                        {rv > lv ? "★ " : ""}{fmt(rv)}
                      </span>
                    </div>
                    <div className="flex h-5 overflow-hidden rounded-md border-[3px] border-ink bg-cream">
                      <div
                        className="h-full transition-all duration-700"
                        style={{
                          width: `${leftPct}%`,
                          backgroundColor: leftData.avenger.hero.bg === "#111827" ? "#3B5BFF" : leftData.avenger.hero.bg,
                        }}
                      />
                      <div
                        className="h-full transition-all duration-700"
                        style={{
                          width: `${rightPct}%`,
                          backgroundColor: rightData.avenger.hero.bg === "#111827" ? "#FF4D8D" : rightData.avenger.hero.bg,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FighterCard({
  data,
  isWinner,
  wins,
}: {
  data: WrappedData;
  isWinner: boolean;
  wins: number;
}) {
  const { hero } = data.avenger;
  return (
    <div
      className="brut-card relative rounded-2xl p-6"
      style={{ backgroundColor: hero.bg, color: hero.text }}
    >
      {isWinner ? (
        <span className="absolute -top-3 right-4 animate-stamp-slam inline-flex items-center gap-1 rounded-md border-2 border-ink bg-limePop px-3 py-1 font-mono text-xs font-bold uppercase text-ink shadow-brut-sm">
          <Crown size={13} /> WINNER
        </span>
      ) : null}

      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-full border-[3px] border-ink bg-white font-display text-xl font-extrabold text-ink shadow-brut-sm">
            {data.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.avatarUrl} alt={data.displayName} className="h-full w-full object-cover" />
            ) : (
              data.displayName.slice(0, 2).toUpperCase()
            )}
          </div>
          <div className="absolute -bottom-1 -right-1 rounded-full border-2 border-ink bg-white p-[1px]">
            <HeroEmblem id={hero.id} size={24} />
          </div>
        </div>
        <div>
          <p className="font-mono text-[10px] font-bold uppercase opacity-90">{hero.name}</p>
          <p className="font-display text-2xl font-extrabold leading-none">@{data.username}</p>
          <p className="mt-1 font-mono text-[11px] font-bold opacity-90">
            {data.power.score.toLocaleString()} XP · {wins}W
          </p>
        </div>
      </div>
    </div>
  );
}
