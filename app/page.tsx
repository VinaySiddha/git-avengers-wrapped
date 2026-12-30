"use client";

import Link from "next/link";
import { HeroEmblem } from "@/components/HeroEmblem";
import { HeroLookup } from "@/components/HeroLookup";
import { FallingText, TypewriterText } from "@/components/KineticText";
import { AVENGERS_ROSTER } from "@/lib/wrapped/avengers";

const FEATURED_IDS = new Set([
  "iron-man",
  "captain-america",
  "thor",
  "hulk",
  "spider-man",
  "doctor-strange",
  "mister-fantastic",
  "deadpool",
  "wolverine",
  "doctor-doom",
  "thanos",
  "loki",
]);

export default function HomePage() {
  const featured = AVENGERS_ROSTER.filter((h) => FEATURED_IDS.has(h.id));
  const extraCount = AVENGERS_ROSTER.length - featured.length;
  return (
    <main className="mx-auto flex min-h-[calc(100vh-74px)] max-w-4xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      {/* Crisp static logo frame (clean background — zero distracting canvas animation) */}
      <div className="mb-7 animate-text-fall overflow-hidden rounded-3xl border-[4px] border-ink bg-ink shadow-brut">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/git-avengers-logo.svg"
          alt="Git Avengers"
          width={118}
          height={118}
          className="h-[106px] w-[106px] object-cover sm:h-[118px] sm:w-[118px]"
        />
      </div>

      {/* Falling kinetic headline */}
      <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-7xl lg:text-[78px]">
        <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <FallingText text="WHICH" delay={80} step={70} />
          <span
            className="inline-block animate-text-fall -rotate-2 rounded-2xl border-[4px] border-ink bg-limePop px-4 py-0.5 shadow-brut"
            style={{ animationDelay: "180ms" }}
          >
            AVENGER
          </span>
        </span>
        <span className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <FallingText text="IS YOUR" delay={290} step={75} />
          <span
            className="inline-block animate-text-fall rotate-1 rounded-2xl border-[4px] border-ink bg-ink px-4 py-0.5 text-limePop shadow-brut"
            style={{ animationDelay: "460ms" }}
          >
            GITHUB?
          </span>
        </span>
      </h1>

      <p className="mt-5 min-h-[24px] font-mono text-xs font-bold uppercase tracking-[0.14em] text-neutral-700 sm:text-sm">
        <TypewriterText text="Your year in code. Unwrapped." speed={32} delay={550} />
      </p>

      <div className="mt-8 w-full animate-stagger-rise stagger-4">
        <HeroLookup centered />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
        {featured.map((hero, idx) => (
          <Link
            key={hero.id}
            href="/heroes"
            title={hero.name}
            className="animate-stagger-rise rounded-xl border-[3px] border-ink bg-white p-1.5 shadow-[3px_3px_0_#0D0D0D] transition hover:-translate-y-1.5 hover:rotate-3"
            style={{ animationDelay: `${500 + idx * 45}ms` }}
          >
            <HeroEmblem id={hero.id} size={34} />
          </Link>
        ))}
        <Link
          href="/heroes"
          className="brut-btn animate-stagger-rise rounded-xl bg-yellowPop px-3.5 py-2.5 font-mono text-xs font-extrabold uppercase text-ink"
          style={{ animationDelay: "1050ms" }}
        >
          +{extraCount} MORE →
        </Link>
      </div>
    </main>
  );
}
