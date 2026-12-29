"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { launchBrutalConfetti } from "@/lib/confetti";
import { HeroEmblem } from "./HeroEmblem";
import { MotionBackdrop } from "./MotionBackdrop";
import { useSound } from "./SoundEngine";
import type { WrappedData } from "@/lib/wrapped/types";

export function AssembleReveal({
  data,
  onComplete,
}: {
  data: WrappedData;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [pulseWave, setPulseWave] = useState(0);
  const { hero, matchPercent } = data.avenger;
  const { playWhoosh, playHeroRevealHit } = useSound();

  useEffect(() => {
    // Opening cinematic whoosh immediately on reveal start
    playWhoosh(1);

    const t1 = window.setTimeout(() => {
      setPhase(1);
      playWhoosh(0.65);
    }, 950);
    const t2 = window.setTimeout(() => {
      setPhase(2);
      playHeroRevealHit();
      launchBrutalConfetti();
    }, 1950);
    const t3 = window.setTimeout(() => onComplete(), 3450);

    const waveTimer = window.setInterval(() => {
      setPulseWave((w) => w + 1);
    }, 120);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearInterval(waveTimer);
    };
  }, [onComplete, playWhoosh, playHeroRevealHit]);

  const bg = phase === 2 ? hero.bg : "#0D0D0D";
  const textColor = phase === 2 ? hero.text : "#FFFDF5";

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden px-6 text-center transition-colors duration-500"
      style={{ backgroundColor: bg, color: textColor }}
    >
      <MotionBackdrop
        scene="warp"
        dark={phase !== 2 || hero.text !== "#0D0D0D"}
        accentColors={[hero.accent, "#C6FF00", "#FFE500", "#FF4D8D", "#00E5C3"]}
      />

      <button
        type="button"
        onClick={onComplete}
        className="brut-btn absolute right-5 top-5 z-20 inline-flex items-center gap-1 rounded-xl bg-white px-4 py-2 font-display text-xs font-extrabold uppercase text-ink"
      >
        Skip <ArrowRight size={14} />
      </button>

      <div className="relative z-10 max-w-xl">
        {phase === 0 && (
          <div className="animate-hero-slam">
            <div className="mx-auto mb-6 grid h-24 w-24 animate-pulse-ring place-items-center overflow-hidden rounded-full border-[4px] border-limePop bg-white font-display text-3xl font-extrabold text-ink shadow-brut">
              {data.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={data.avatarUrl} alt={data.displayName} className="h-full w-full object-cover" />
              ) : (
                data.displayName.slice(0, 2).toUpperCase()
              )}
            </div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-limePop">
              SCANNING
            </p>
            <h2 className="mt-2 font-display text-5xl font-extrabold uppercase text-cream sm:text-6xl">
              @{data.username}
            </h2>
            <p className="mt-3 font-mono text-sm font-bold text-yellowPop">
              {data.battleStats.publicRepos} REPOS · {data.battleStats.totalStars.toLocaleString()} STARS
            </p>
          </div>
        )}

        {phase === 1 && (
          <div className="animate-card-pop">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-mintPop">
              {data.contributions.totalContributions.toLocaleString()} CONTRIBUTIONS
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase text-cream sm:text-6xl">
              {data.contributions.activeDays} ACTIVE DAYS
            </h2>

            {/* Live animated GIF-like contribution flash grid */}
            <div className="mx-auto mt-6 grid max-w-xs grid-cols-10 gap-1.5 rounded-2xl border-[3px] border-cream bg-black/60 p-4">
              {Array.from({ length: 40 }, (_, i) => {
                const wave = (i + pulseWave) % 5;
                const colors = ["#1F2937", "#00E5C3", "#C6FF00", "#FFE500", "#FF4D8D"];
                return (
                  <span
                    key={i}
                    className="aspect-square rounded-[4px] transition-colors duration-100"
                    style={{ backgroundColor: colors[wave] }}
                  />
                );
              })}
            </div>
          </div>
        )}

        {phase === 2 && (
          <div className="animate-hero-slam">
            <div className="relative mx-auto mb-5 w-fit">
              <div className="grid h-32 w-32 place-items-center overflow-hidden rounded-full border-[5px] border-ink bg-white shadow-brut-lg">
                {data.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={data.avatarUrl} alt={data.displayName} className="h-full w-full object-cover" />
                ) : (
                  <span className="font-display text-4xl font-extrabold text-ink">
                    {data.displayName.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="absolute -bottom-2 -right-4 rounded-2xl border-[3px] border-ink bg-white p-1 shadow-brut">
                <HeroEmblem id={hero.id} size={52} />
              </div>
            </div>

            <span
              className="inline-block rounded-md border-[3px] border-ink px-4 py-1 font-mono text-xs font-bold uppercase shadow-brut-sm"
              style={{ backgroundColor: hero.accent, color: hero.badgeText }}
            >
              {matchPercent}% MATCH
            </span>

            <h2 className="mt-4 font-display text-6xl font-extrabold uppercase leading-[0.9] sm:text-7xl">
              {hero.name}!
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
