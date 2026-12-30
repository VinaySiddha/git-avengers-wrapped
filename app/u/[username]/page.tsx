"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Swords } from "lucide-react";
import { ContributionCalendar } from "@/components/ContributionCalendar";
import { HeroEmblem } from "@/components/HeroEmblem";
import { WrappedExperience } from "@/components/WrappedExperience";
import { saveHeroToArchive } from "@/lib/wrapped/archive";
import type { WrappedData } from "@/lib/wrapped/types";

export default function UserWrappedPage() {
  const params = useParams<{ username: string }>();
  const username = decodeURIComponent(params.username || "").trim();

  const [data, setData] = useState<WrappedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;
    let active = true;
    setLoading(true);
    setError(null);

    fetch(`/api/github/public?username=${encodeURIComponent(username)}`)
      .then(async (res) => {
        const body = (await res.json()) as WrappedData & { error?: string };
        if (!res.ok) throw new Error(body.error || "Could not load user.");
        return body;
      })
      .then((body) => {
        if (!active) return;
        setData(body);
        saveHeroToArchive({
          username: body.username,
          displayName: body.displayName,
          avatarUrl: body.avatarUrl,
          avengerId: body.avenger.hero.id,
          avengerName: body.avenger.hero.name,
          avengerBg: body.avenger.hero.bg,
          avengerText: body.avenger.hero.text,
          powerScore: body.power.score,
          publicRepos: body.battleStats.publicRepos,
          totalStars: body.battleStats.totalStars,
          topLanguage: body.stats.quaternaryValue,
          savedAt: new Date().toISOString(),
        });
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "Failed to load.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [username]);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="brut-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 font-display text-xs font-bold uppercase text-ink"
        >
          <ArrowLeft size={14} /> Search
        </Link>

        {data ? (
          <Link
            href="/battle"
            className="brut-btn inline-flex items-center gap-1.5 rounded-xl bg-pinkPop px-4 py-2 font-display text-xs font-bold uppercase text-white"
          >
            <Swords size={14} /> Battle
          </Link>
        ) : null}
      </div>

      {loading ? (
        <div className="brut-card mx-auto mt-16 flex max-w-sm items-center justify-center gap-3 rounded-2xl bg-yellowPop p-8 font-display text-lg font-extrabold uppercase text-ink">
          <Loader2 size={22} className="animate-spin" />
          @{username}
        </div>
      ) : error ? (
        <div className="brut-card mx-auto mt-12 max-w-lg rounded-2xl bg-pinkPop p-8 text-white">
          <div className="flex items-center gap-2 font-display text-2xl font-extrabold uppercase">
            <AlertCircle size={24} /> Not Found
          </div>
          <p className="mt-2 font-mono text-sm">{error}</p>
          <Link
            href="/"
            className="brut-btn mt-5 inline-block rounded-xl bg-yellowPop px-5 py-2.5 font-display text-xs font-bold uppercase text-ink"
          >
            Try Another
          </Link>
        </div>
      ) : data ? (
        <>
          <div
            className="brut-card-lg mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:p-6"
            style={{
              backgroundColor: data.avenger.hero.bg,
              color: data.avenger.hero.text,
            }}
          >
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="grid h-[70px] w-[70px] place-items-center overflow-hidden rounded-full border-[4px] border-ink bg-white font-display text-2xl font-extrabold text-ink shadow-brut-sm">
                  {data.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={data.avatarUrl}
                      alt={data.displayName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    data.displayName.slice(0, 2).toUpperCase()
                  )}
                </div>
                <div className="absolute -bottom-1 -right-2 rounded-full border-2 border-ink bg-white p-0.5">
                  <HeroEmblem id={data.avenger.hero.id} size={26} />
                </div>
              </div>
              <div>
                <span
                  className="inline-block rounded border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                  style={{
                    backgroundColor: data.avenger.hero.accent,
                    color: data.avenger.hero.badgeText,
                  }}
                >
                  {data.avenger.hero.faction === "villain"
                    ? "VILLAIN · "
                    : data.avenger.hero.faction === "doomsday"
                      ? "DOOMSDAY · "
                      : ""}
                  {data.avenger.hero.name} · {data.avenger.matchPercent}%
                  {data.avenger.source === "gemini" ? " · ✦ GEMINI AI" : ""}
                </span>
                <h1 className="mt-1 font-display text-3xl font-extrabold leading-none sm:text-4xl">
                  {data.displayName}
                </h1>
                <p className="mt-1 font-mono text-xs font-bold opacity-90">
                  @{data.username}
                </p>
              </div>
            </div>
          </div>

          {/* Prominent Contribution Map */}
          <div className="brut-card mb-8 rounded-2xl bg-ink p-5 text-cream">
            <ContributionCalendar contributions={data.contributions} />
          </div>

          <WrappedExperience data={data} defaultTab="deck" />
        </>
      ) : null}
    </main>
  );
}
