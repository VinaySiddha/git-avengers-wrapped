"use client";

import { useCallback, useState } from "react";
import { Crown, Dices, Flame, Layers, LayoutGrid, Play, Printer } from "lucide-react";
import { AssembleReveal } from "./AssembleReveal";
import { WrappedDeck } from "./WrappedDeck";
import { BentoAnalytics } from "./BentoAnalytics";
import { CardStudio } from "./CardStudio";
import { ScrambleText, TypewriterText } from "./KineticText";
import { useSound } from "./SoundEngine";
import type { WrappedData } from "@/lib/wrapped/types";

type TabId = "deck" | "studio" | "bento" | "roast";

export function WrappedExperience({
  data,
  defaultTab = "deck",
  autoOpenStory = true,
}: {
  data: WrappedData;
  defaultTab?: TabId;
  autoOpenStory?: boolean;
}) {
  const [tab, setTab] = useState<TabId>(defaultTab);
  const [showReveal, setShowReveal] = useState(autoOpenStory);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [verdictMode, setVerdictMode] = useState<"roast" | "hype">("roast");
  const [lineIdx, setLineIdx] = useState(0);
  const { startMusic, stopMusic, playClick, playStamp, playFanfare } = useSound();

  const lines = verdictMode === "roast" ? data.roastLines : data.hypeLines;

  const openFullStory = () => {
    setIsStoryOpen(true);
    startMusic();
  };

  const closeFullStory = () => {
    setIsStoryOpen(false);
    stopMusic();
  };

  const handleRevealComplete = useCallback(() => {
    setShowReveal(false);
    setIsStoryOpen(true);
    startMusic();
  }, [startMusic]);

  return (
    <div>
      {showReveal ? (
        <AssembleReveal data={data} onComplete={handleRevealComplete} />
      ) : null}

      {isStoryOpen ? (
        <WrappedDeck data={data} fullScreen onClose={closeFullStory} />
      ) : null}

      {/* Tab switcher + Play Full-Screen Story button */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "deck", label: "Story", icon: <Layers size={15} />, activeBg: "bg-limePop text-ink" },
              { id: "studio", label: "Share Card", icon: <Printer size={15} />, activeBg: "bg-yellowPop text-ink" },
              { id: "bento", label: "Stats", icon: <LayoutGrid size={15} />, activeBg: "bg-mintPop text-ink" },
              { id: "roast", label: "Roast / Hype", icon: <Flame size={15} />, activeBg: "bg-pinkPop text-white" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                playClick();
              }}
              className={`brut-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider sm:text-sm ${
                tab === item.id ? item.activeBg : "bg-white text-ink"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowReveal(true)}
            className="brut-btn inline-flex items-center gap-2 rounded-xl bg-yellowPop px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-ink sm:text-sm"
          >
            Replay Intro
          </button>
          <button
            type="button"
            onClick={openFullStory}
            className="brut-btn inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-limePop sm:text-sm"
          >
            <Play size={14} className="fill-limePop" /> Play Story
          </button>
        </div>
      </div>

      {tab === "deck" && <WrappedDeck data={data} onOpenFullScreen={openFullStory} />}
      {tab === "studio" && <CardStudio data={data} />}
      {tab === "bento" && <BentoAnalytics data={data} />}

      {tab === "roast" && (
        <div className="mx-auto max-w-2xl">
          <div className="brut-card-lg rounded-2xl bg-ink p-7 text-cream sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border-2 border-cream p-1">
                <button
                  type="button"
                  onClick={() => {
                    setVerdictMode("roast");
                    setLineIdx(0);
                    playStamp();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-display text-xs font-bold uppercase ${
                    verdictMode === "roast" ? "bg-pinkPop text-white" : "text-neutral-300"
                  }`}
                >
                  <Flame size={14} /> Roast
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVerdictMode("hype");
                    setLineIdx(0);
                    playFanfare();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-display text-xs font-bold uppercase ${
                    verdictMode === "hype" ? "bg-limePop text-ink" : "text-neutral-300"
                  }`}
                >
                  <Crown size={14} /> Hype
                </button>
              </div>

              <span className="font-mono text-xs text-neutral-400">
                {(lineIdx % lines.length) + 1} / {lines.length}
              </span>
            </div>

            <div
              key={`${verdictMode}-${lineIdx}`}
              className={`mt-6 min-h-[140px] rounded-2xl border-[3px] border-cream p-6 animate-card-pop ${
                verdictMode === "roast" ? "bg-pinkPop text-white" : "bg-limePop text-ink"
              }`}
            >
              <span className="inline-block -rotate-2 rounded border-2 border-ink bg-yellowPop px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">
                <ScrambleText text={verdictMode === "roast" ? "S.H.I.E.L.D. ROAST" : "AVENGER CERTIFIED"} duration={380} />
              </span>
              <p className="mt-4 font-display text-2xl font-extrabold leading-snug sm:text-3xl">
                “<TypewriterText text={lines[lineIdx % lines.length]} speed={22} delay={120} />”
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setLineIdx((i) => i + 1);
                playClick();
              }}
              className="brut-btn mt-5 inline-flex items-center gap-2 rounded-xl bg-yellowPop px-5 py-3 font-display text-sm font-extrabold uppercase text-ink"
            >
              <Dices size={16} /> Reroll
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
