"use client";

import { useState } from "react";
import { HeroEmblem } from "@/components/HeroEmblem";
import { AVENGERS_ROSTER, type AvengerFaction } from "@/lib/wrapped/avengers";

type Filter = "all" | AvengerFaction;

const FACTION_BADGES: Record<AvengerFaction, { label: string; bg: string; text: string }> = {
  hero: { label: "AVENGER", bg: "#C6FF00", text: "#0D0D0D" },
  doomsday: { label: "DOOMSDAY", bg: "#FFE500", text: "#0D0D0D" },
  villain: { label: "VILLAIN", bg: "#FF4D8D", text: "#FFFFFF" },
};

export default function HeroesPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all"
      ? AVENGERS_ROSTER
      : AVENGERS_ROSTER.filter((h) => h.faction === filter);

  const counts = {
    all: AVENGERS_ROSTER.length,
    hero: AVENGERS_ROSTER.filter((h) => h.faction === "hero").length,
    doomsday: AVENGERS_ROSTER.filter((h) => h.faction === "doomsday").length,
    villain: AVENGERS_ROSTER.filter((h) => h.faction === "villain").length,
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight text-ink">
          {AVENGERS_ROSTER.length} CHARACTERS
        </h1>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: `ALL (${counts.all})`, active: "bg-ink text-limePop" },
              { id: "hero", label: `AVENGERS (${counts.hero})`, active: "bg-limePop text-ink" },
              { id: "doomsday", label: `DOOMSDAY (${counts.doomsday})`, active: "bg-yellowPop text-ink" },
              { id: "villain", label: `VILLAINS (${counts.villain})`, active: "bg-pinkPop text-white" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`brut-btn rounded-xl px-3.5 py-2 font-mono text-xs font-bold uppercase ${
                filter === btn.id ? btn.active : "bg-white text-ink"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((hero) => {
          const badge = FACTION_BADGES[hero.faction];
          return (
            <div
              key={hero.id}
              className="brut-card flex flex-col justify-between rounded-2xl p-5"
              style={{ backgroundColor: hero.bg, color: hero.text }}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="rounded-xl border-[3px] border-ink bg-white p-1.5 shadow-brut-sm">
                    <HeroEmblem id={hero.id} size={46} />
                  </div>
                  <span
                    className="rounded border-2 border-ink px-2 py-0.5 font-mono text-[9px] font-bold uppercase"
                    style={{ backgroundColor: badge.bg, color: badge.text }}
                  >
                    {badge.label}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-extrabold uppercase leading-none">
                  {hero.name}
                </h2>
                <p className="mt-1 font-mono text-[10px] font-bold uppercase opacity-85">
                  {hero.superpower}
                </p>
              </div>

              <div className="mt-4 rounded-lg border-2 border-ink bg-white px-2.5 py-1.5 text-center font-mono text-[10px] font-bold text-ink">
                {hero.favoriteStack}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
