"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Crown,
  Dices,
  ExternalLink,
  Flame,
  Instagram,
  Linkedin,
  Maximize2,
  Music,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  SkipForward,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { launchBrutalConfetti } from "@/lib/confetti";
import {
  buildInstagramCaption,
  buildLinkedInCaption,
  renderShareCardBlob,
  triggerBlobDownload,
} from "@/lib/wrapped/share";
import { ContributionCalendar } from "./ContributionCalendar";
import { HeroEmblem } from "./HeroEmblem";
import {
  CountUpNumber,
  FallingText,
  ScrambleText,
  TypewriterText,
} from "./KineticText";
import { StoryMotionStage } from "./StoryMotionStage";
import { useSound } from "./SoundEngine";
import type { WrappedData } from "@/lib/wrapped/types";

const TIER_LADDER = [
  "BYTE ROOKIE",
  "COMMIT GOBLIN",
  "MERGE MECHANIC",
  "PR WARLORD",
  "STAFF WIZARD",
  "OPEN-SOURCE MYTH",
];
const REACTION_EMOJIS = ["🔥", "⚡", "🤯", "👑", "💀", "❤️"];

interface FloatingReaction {
  id: number;
  emoji: string;
  left: number;
}

export function WrappedDeck({
  data,
  compact = false,
  fullScreen = false,
  onClose,
  onOpenFullScreen,
}: {
  data: WrappedData;
  compact?: boolean;
  fullScreen?: boolean;
  onClose?: () => void;
  onOpenFullScreen?: () => void;
}) {
  const { hero, matchPercent, reasons, runnerUpName } = data.avenger;

  const slideMeta = [
    { label: "INTRO", bg: "#0D0D0D", text: "#FFFDF5", isDark: true },
    { label: "HERO", bg: hero.bg, text: hero.text, isDark: hero.text === "#FFFFFF" || hero.text === "#FFFDF5" },
    { label: "STREAK", bg: "#C6FF00", text: "#0D0D0D", isDark: false },
    { label: "MONTH", bg: "#00E5C3", text: "#0D0D0D", isDark: false },
    { label: "LANGUAGE", bg: "#FF4D8D", text: "#0D0D0D", isDark: false },
    { label: "EVOLUTION", bg: "#FFFFFF", text: "#0D0D0D", isDark: false },
    { label: "DAILY", bg: "#0B0E18", text: "#FFFDF5", isDark: true },
    { label: "PERSONA", bg: "#FFE500", text: "#0D0D0D", isDark: false },
    { label: "MAIN REPO", bg: "#3B5BFF", text: "#FFFFFF", isDark: true },
    { label: "FINALE", bg: "#0D0D0D", text: "#FFFDF5", isDark: true },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [isPlaying, setIsPlaying] = useState(fullScreen);
  const [isHeld, setIsHeld] = useState(false);
  const [verdictMode, setVerdictMode] = useState<"roast" | "hype">("roast");
  const [lineIndex, setLineIndex] = useState(0);
  const [stamped, setStamped] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [sharing, setSharing] = useState(false);
  const [reactions, setReactions] = useState<FloatingReaction[]>([]);
  const deckRef = useRef<HTMLDivElement>(null);
  const reactionIdRef = useRef(0);
  const pointerDownTimeRef = useRef<number>(0);

  const {
    playing: musicPlaying,
    audioUnlocked,
    trackName,
    trackColor,
    setStoryModeOpen,
    startMusic,
    togglePlay: toggleMusic,
    nextTrack,
    playClick,
    playStamp,
    playReaction,
    playFanfare,
  } = useSound();

  const slideCount = slideMeta.length;
  const current = slideMeta[activeIndex];
  const storyAutoAdvancing = isPlaying && !isHeld;
  const initials = data.displayName
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (!fullScreen) return;
    setStoryModeOpen(true);
    setIsPlaying(true);
    startMusic();
    document.body.style.overflow = "hidden";
    return () => {
      setStoryModeOpen(false);
      document.body.style.overflow = "";
    };
  }, [fullScreen, setStoryModeOpen, startMusic]);

  const showToast = (msg: string) => {
    setShareToast(msg);
    window.setTimeout(() => setShareToast(null), 3200);
  };

  const goNext = useCallback(() => {
    playClick();
    setDirection("next");
    setActiveIndex((prev) => {
      if (prev + 1 >= slideCount) {
        if (fullScreen) {
          setIsPlaying(false);
          return prev;
        }
        return 0;
      }
      const next = prev + 1;
      if (next === 1 || next === slideCount - 1) playFanfare();
      return next;
    });
  }, [playClick, playFanfare, slideCount, fullScreen]);

  const goPrev = useCallback(() => {
    playClick();
    setDirection("prev");
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }, [playClick]);

  const replayStory = useCallback(() => {
    setDirection("prev");
    setActiveIndex(0);
    setIsPlaying(true);
    startMusic();
    playFanfare();
  }, [startMusic, playFanfare]);

  useEffect(() => {
    if (!storyAutoAdvancing) return;
    const t = window.setTimeout(() => {
      setDirection("next");
      setActiveIndex((prev) => {
        if (prev + 1 >= slideCount) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 6200);
    return () => window.clearTimeout(t);
  }, [storyAutoAdvancing, activeIndex, slideCount]);

  useEffect(() => {
    if (compact) return;
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON" || tag === "A") return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape" && fullScreen && onClose) onClose();
      if (e.key === "m" || e.key === "M") toggleMusic();
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compact, fullScreen, onClose, goNext, goPrev, toggleMusic]);

  const fireReaction = (emoji: string) => {
    playReaction();
    const id = ++reactionIdRef.current;
    const left = 18 + Math.random() * 64;
    setReactions((prev) => [...prev, { id, emoji, left }]);
    window.setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== id));
    }, 1150);
  };

  const activeLines = verdictMode === "roast" ? data.roastLines : data.hypeLines;
  const verdictLine = activeLines[lineIndex % activeLines.length];

  const handleCopy = async () => {
    const text = [
      `🦸 GIT AVENGERS ${data.year} — @${data.username}`,
      `Matched Hero: ${hero.name} (${matchPercent}% MATCH)`,
      `${data.stats.primaryLabel}: ${data.stats.primaryValue.toLocaleString()} | ${data.stats.secondaryLabel}: ${data.stats.secondaryValue.toLocaleString()} | Stack: ${data.stats.quaternaryValue}`,
      `"${verdictLine}"`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      launchBrutalConfetti(deckRef.current);
      playFanfare();
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleShareInstagram = async () => {
    setSharing(true);
    try {
      const blob = await renderShareCardBlob(data, "instagram", {
        bg: hero.bg,
        accent: hero.accent,
        ink: hero.text,
      });
      if (!blob) return;
      const caption = buildInstagramCaption(data);
      const file = new File([blob], `git-avengers-${data.username}-story.png`, {
        type: "image/png",
      });
      try {
        await navigator.clipboard.writeText(caption);
      } catch {
        // Ignore clipboard denial
      }
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Git Avengers Story", text: caption });
        showToast("Shared! Pick Instagram Stories.");
      } else {
        triggerBlobDownload(blob, file.name);
        showToast("9:16 Story PNG saved + caption copied!");
      }
      launchBrutalConfetti(deckRef.current);
      playFanfare();
    } finally {
      setSharing(false);
    }
  };

  const handleShareLinkedIn = async () => {
    setSharing(true);
    try {
      const shareUrl =
        typeof window !== "undefined"
          ? `${window.location.origin}/u/${encodeURIComponent(data.username)}`
          : `https://github.com/${data.username}`;
      const caption = buildLinkedInCaption(data, shareUrl);
      try {
        await navigator.clipboard.writeText(caption);
      } catch {
        // Ignore
      }
      const blob = await renderShareCardBlob(data, "linkedin", {
        bg: hero.bg,
        accent: hero.accent,
        ink: hero.text,
      });
      if (blob) {
        triggerBlobDownload(blob, `git-avengers-${data.username}-linkedin.png`);
      }
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
        "_blank",
        "noopener,noreferrer"
      );
      showToast("LinkedIn PNG saved + post text copied!");
      launchBrutalConfetti(deckRef.current);
      playFanfare();
    } finally {
      setSharing(false);
    }
  };

  const handleStorySurfaceTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button, a, input")) return;
    if (Date.now() - pointerDownTimeRef.current > 260) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.3) goPrev();
    else goNext();
  };

  const wrapperClass = fullScreen
    ? "fixed inset-0 z-50 flex flex-col justify-between overflow-hidden transition-colors duration-300"
    : `mx-auto w-full ${compact ? "max-w-[405px]" : "max-w-[540px]"}`;

  const innerFrameClass = fullScreen
    ? "relative flex h-full w-full flex-col justify-between px-4 pb-5 pt-3 sm:px-8 sm:pt-4"
    : `brut-card-lg relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-colors duration-300 sm:p-6 ${
        compact ? "min-h-[565px]" : "min-h-[660px]"
      }`;

  return (
    <div
      ref={deckRef}
      className={wrapperClass}
      style={fullScreen ? { backgroundColor: current.bg, color: current.text } : undefined}
    >
      <div
        className={innerFrameClass}
        style={!fullScreen ? { backgroundColor: current.bg, color: current.text } : undefined}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button, a, input")) return;
          pointerDownTimeRef.current = Date.now();
          setIsHeld(true);
        }}
        onPointerUp={() => setIsHeld(false)}
        onPointerLeave={() => setIsHeld(false)}
        onClick={handleStorySurfaceTap}
      >
        <StoryMotionStage
          ribbonText={
            activeIndex === 0
              ? `${data.year} STORY`
              : activeIndex === 1
                ? hero.name
                : activeIndex === 2
                  ? `${data.story.longestStreak.days} DAY STREAK`
                  : activeIndex === 3
                    ? data.story.mostProductiveMonth.month
                    : activeIndex === 4
                      ? data.story.favoriteLanguage.name
                      : activeIndex === 5
                        ? data.story.evolution.arcLabel
                        : activeIndex === 6
                          ? "365 DAYS"
                          : activeIndex === 7
                            ? data.story.developerPersonality.title
                            : activeIndex === 8
                              ? data.story.mostActiveRepo.name
                              : hero.name
          }
          accent={hero.accent}
          isDark={current.isDark}
          slideIndex={activeIndex}
          fullScreen={fullScreen}
        />

        {/* Floating emoji reactions */}
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
          {reactions.map((r) => (
            <span
              key={r.id}
              className="animate-float-reaction absolute bottom-20 text-4xl"
              style={{ left: `${r.left}%` }}
            >
              {r.emoji}
            </span>
          ))}
        </div>

        {/* Share Toast */}
        {shareToast ? (
          <div className="fixed left-1/2 top-20 z-[70] -translate-x-1/2 rounded-xl border-[3px] border-ink bg-limePop px-4 py-2 font-mono text-xs font-bold text-ink shadow-brut">
            {shareToast}
          </div>
        ) : null}

        {/* TOP BAR: Progress Segments + User's REAL GitHub Profile Picture + Auto-Playing Music Pill */}
        <div className="relative z-20 mx-auto w-full max-w-4xl">
          <div className="flex gap-1">
            {slideMeta.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                aria-label={`Jump to card ${idx + 1}: ${s.label}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setDirection(idx > activeIndex ? "next" : "prev");
                  playClick();
                  setActiveIndex(idx);
                }}
                className={`h-1.5 flex-1 overflow-hidden rounded-full sm:h-2 ${
                  current.isDark ? "bg-white/25" : "bg-black/20"
                }`}
              >
                <span
                  key={idx === activeIndex && isPlaying ? `ig-run-${activeIndex}` : `ig-stop-${idx}`}
                  className={`block h-full origin-left ${current.isDark ? "bg-limePop" : "bg-ink"} ${
                    idx < activeIndex ? "w-full" : idx === activeIndex ? (isPlaying ? "w-full animate-progress-fill" : "w-full") : "w-0"
                  }`}
                  style={
                    idx === activeIndex && isPlaying
                      ? { animationPlayState: isHeld ? "paused" : "running" }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            {/* USER'S REAL PROFILE PICTURE with tiny Hero Emblem badge */}
            <div className="flex items-center gap-2.5">
              <div className="relative h-10 w-10 shrink-0">
                <div className="animate-pulse-ring grid h-10 w-10 place-items-center overflow-hidden rounded-full border-2 border-ink bg-white font-display text-xs font-bold text-ink shadow-brut-sm">
                  {data.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={data.avatarUrl}
                      alt={data.displayName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>
                <span className="absolute -bottom-1 -right-1 rounded-full border border-ink bg-white p-[1px]">
                  <HeroEmblem id={hero.id} size={15} />
                </span>
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-xs font-bold sm:text-sm">
                    {data.displayName}
                  </span>
                  <span className="font-mono text-[10px] font-bold opacity-70">
                    · {activeIndex + 1}/{slideCount}
                  </span>
                </div>
                <p className="font-mono text-[9px] font-bold uppercase opacity-75">
                  @{data.username} · {hero.name}
                </p>
              </div>
            </div>

            {/* TOP MUSIC PILL */}
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-2.5 py-1 text-cream shadow-brut-sm">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMusic();
                  }}
                  aria-label={musicPlaying ? "Mute song" : "Play song"}
                  className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase"
                >
                  {musicPlaying ? (
                    <span className="flex h-3 items-end gap-0.5">
                      <span
                        className={`w-1 rounded-t-[1px] ${audioUnlocked ? "animate-eq-1 h-full" : "h-1"}`}
                        style={{ backgroundColor: trackColor }}
                      />
                      <span
                        className={`w-1 rounded-t-[1px] ${audioUnlocked ? "animate-eq-2 h-full" : "h-2"}`}
                        style={{ backgroundColor: trackColor }}
                      />
                      <span
                        className={`w-1 rounded-t-[1px] ${audioUnlocked ? "animate-eq-3 h-full" : "h-1"}`}
                        style={{ backgroundColor: trackColor }}
                      />
                    </span>
                  ) : (
                    <VolumeX size={12} className="text-neutral-400" />
                  )}
                  <Music size={11} style={{ color: trackColor }} className="hidden sm:inline" />
                  <span className="max-w-[92px] truncate sm:max-w-[120px]">
                    {musicPlaying ? (audioUnlocked ? trackName : "TAP SOUND") : "OFF"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextTrack();
                  }}
                  title="Next song"
                  aria-label="Next song"
                  className="border-l border-neutral-700 pl-1.5 text-neutral-300 hover:text-white"
                >
                  <SkipForward size={11} />
                </button>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPlaying((p) => !p);
                }}
                aria-label={isPlaying ? "Pause story" : "Play story"}
                className="brut-btn grid h-8 w-8 place-items-center rounded-full bg-white text-ink"
              >
                {isPlaying ? <Pause size={12} strokeWidth={3} /> : <Play size={12} strokeWidth={3} className="ml-0.5" />}
              </button>

              {fullScreen && onClose ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                  }}
                  aria-label="Close full-screen story"
                  className="brut-btn grid h-8 w-8 place-items-center rounded-full bg-pinkPop text-white"
                >
                  <X size={15} strokeWidth={3} />
                </button>
              ) : onOpenFullScreen ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    startMusic();
                    onOpenFullScreen();
                  }}
                  aria-label="Open full-screen story"
                  className="brut-btn grid h-8 w-8 place-items-center rounded-full bg-limePop text-ink"
                >
                  <Maximize2 size={13} strokeWidth={2.8} />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* CENTER STORY CONTENT WITH DIRECTIONAL ANIMATION */}
        <div
          key={activeIndex}
          className={`relative z-10 mx-auto my-auto flex w-full flex-col justify-center ${
            direction === "next" ? "animate-swipe-next" : "animate-swipe-prev"
          } ${fullScreen ? (activeIndex === 6 ? "max-w-3xl py-2" : "max-w-xl py-4") : "py-4"}`}
        >
          {/* CARD 1: INTRO */}
          {activeIndex === 0 && (
            <div className="text-center">
              <div className="relative mx-auto mb-6 w-fit animate-box-spin overflow-hidden rounded-2xl border-[3px] border-cream bg-ink shadow-brut">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer-sweep" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/git-avengers-logo.svg"
                  alt="Git Avengers"
                  width={fullScreen ? 176 : 136}
                  height={fullScreen ? 176 : 136}
                  className={`object-cover ${fullScreen ? "h-44 w-44" : "h-32 w-32"}`}
                />
              </div>
              <span className="inline-flex animate-box-left items-center gap-1.5 rounded-full border-2 border-limePop bg-limePop/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-limePop" style={{ animationDelay: "160ms" }}>
                <Volume2 size={12} /> <ScrambleText text={trackName} duration={420} />
              </span>
              <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.95] text-cream sm:text-6xl">
                <FallingText text={data.displayName} delay={80} step={80} />
              </h2>
              <p className="mx-auto mt-3 min-h-[42px] max-w-md font-mono text-xs font-bold leading-5 text-yellowPop sm:text-sm">
                <TypewriterText text={data.story.introLine} speed={22} delay={240} />
              </p>
              <div className="mx-auto mt-5 flex w-fit animate-box-up items-center gap-1 rounded-xl border-2 border-limePop bg-black/50 p-2" style={{ animationDelay: "360ms" }}>
                {Array.from({ length: 12 }, (_, i) => (
                  <span
                    key={i}
                    className="h-3 w-3 animate-eye-catch rounded-[3px]"
                    style={{
                      backgroundColor: ["#00E5C3", "#C6FF00", "#FFE500", "#FF4D8D"][i % 4],
                      animationDelay: `${i * 120}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* CARD 2: REAL PROFILE PICTURE + AVENGER HERO REVEAL */}
          {activeIndex === 1 && (
            <div className="text-center">
              <div className="relative mx-auto mb-5 w-fit">
                <div className="animate-pulse-ring grid h-28 w-28 place-items-center overflow-hidden rounded-full border-[4px] border-ink bg-white font-display text-4xl font-extrabold text-ink shadow-brut sm:h-32 sm:w-32">
                  {data.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={data.avatarUrl}
                      alt={data.displayName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>
                <div className="animate-hero-slam absolute -bottom-2 -right-3 rounded-2xl border-[3px] border-ink bg-white p-1 shadow-brut-sm">
                  <HeroEmblem id={hero.id} size={44} />
                </div>
              </div>

              <span
                className="gloss-sheen inline-block animate-box-right -rotate-1 rounded-md border-2 border-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest shadow-brut-sm"
                style={{ backgroundColor: hero.accent, color: hero.badgeText, animationDelay: "120ms" }}
              >
                <ScrambleText
                  text={`${
                    hero.faction === "villain"
                      ? "VILLAIN · "
                      : hero.faction === "doomsday"
                        ? "DOOMSDAY · "
                        : ""
                  }${matchPercent}% MATCH · ${hero.codename}${
                    data.avenger.source === "gemini" ? " · ✦ AI" : ""
                  }`}
                  duration={520}
                />
              </span>

              <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.94] sm:text-6xl">
                <FallingText text={hero.name} by="char" delay={90} step={42} className="justify-center" />
              </h2>
              <p className="mx-auto mt-4 min-h-[60px] max-w-md gloss-sheen animate-box-up rounded-xl border-[3px] border-ink bg-white px-4 py-3 text-sm font-bold leading-snug text-ink shadow-brut-sm" style={{ animationDelay: "220ms" }}>
                “<TypewriterText text={data.headline || hero.tagline} speed={22} delay={340} />”
              </p>

              <div className="mx-auto mt-4 max-w-md space-y-1.5 text-left">
                {reasons.map((r, i) => (
                  <div
                    key={r}
                    className={`gloss-sheen flex items-center gap-2 rounded-lg border-2 border-ink bg-black/20 px-3 py-2 font-mono text-[11px] font-bold ${
                      i % 2 === 0 ? "animate-box-left" : "animate-box-right"
                    }`}
                    style={{ animationDelay: `${280 + i * 110}ms` }}
                  >
                    <Zap size={13} className="shrink-0" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 animate-box-up font-mono text-[10px] font-bold uppercase opacity-80" style={{ animationDelay: "620ms" }}>
                <ScrambleText text={`RUNNER-UP: ${runnerUpName}`} duration={600} />
              </p>
            </div>
          )}

          {/* CARD 3: LONGEST CODING STREAK CHAPTER */}
          {activeIndex === 2 && (
            <div>
              <span className="gloss-sheen inline-flex animate-box-left items-center gap-1 rounded-md border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-limePop">
                <Flame size={12} /> <ScrambleText text="CHAPTER 01 · LONGEST STREAK" duration={460} />
              </span>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-7xl font-extrabold leading-none text-ink sm:text-8xl">
                  <CountUpNumber value={data.story.longestStreak.days} duration={850} />
                </span>
                <span className="font-display text-3xl font-extrabold uppercase text-ink sm:text-4xl">
                  <FallingText text="DAYS" delay={140} step={65} />
                </span>
              </div>

              {data.story.longestStreak.startDate && data.story.longestStreak.endDate ? (
                <span className="gloss-sheen mt-2 inline-block animate-box-right rounded-md border-2 border-ink bg-yellowPop px-3 py-1 font-mono text-xs font-bold text-ink shadow-brut-sm" style={{ animationDelay: "160ms" }}>
                  {data.story.longestStreak.startDate} → {data.story.longestStreak.endDate}
                </span>
              ) : null}

              <div className="gloss-sheen mt-5 animate-box-up rounded-2xl border-[3px] border-ink bg-white p-5 shadow-brut" style={{ animationDelay: "200ms" }}>
                <p className="min-h-[54px] font-display text-lg font-extrabold leading-snug text-ink sm:text-xl">
                  “<TypewriterText text={data.story.longestStreak.narrative} speed={20} delay={280} />”
                </p>
                <div className="mt-4 h-5 overflow-hidden rounded-md border-[3px] border-ink bg-neutral-100">
                  <div
                    className="candy-bar h-full origin-left animate-bar-grow-x animate-stripe-move bg-pinkPop"
                    style={{ width: `${Math.min(100, Math.max(18, data.story.longestStreak.days * 2.4))}%`, animationDelay: "340ms" }}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="gloss-sheen animate-box-left rounded-xl border-[3px] border-ink bg-cream p-3.5 shadow-brut-sm" style={{ animationDelay: "320ms" }}>
                  <p className="font-mono text-[10px] font-bold uppercase text-neutral-600">Current Streak</p>
                  <p className="font-display text-3xl font-extrabold text-ink">
                    <CountUpNumber value={data.contributions.currentStreak} suffix="d" />
                  </p>
                </div>
                <div className="gloss-sheen animate-box-right rounded-xl border-[3px] border-ink bg-ink p-3.5 text-limePop shadow-brut-sm" style={{ animationDelay: "390ms" }}>
                  <p className="font-mono text-[10px] font-bold uppercase opacity-80">Power Score</p>
                  <p className="font-display text-3xl font-extrabold">
                    <CountUpNumber value={data.power.score} suffix=" XP" />
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CARD 4: MOST PRODUCTIVE MONTH CHAPTER */}
          {activeIndex === 3 && (
            <div>
              <span className="gloss-sheen inline-flex animate-box-left items-center gap-1 rounded-md border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-yellowPop">
                <ScrambleText text="CHAPTER 02 · MOST PRODUCTIVE MONTH" duration={450} />
              </span>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <h3 className="font-display text-5xl font-extrabold uppercase leading-none text-ink sm:text-6xl">
                  <FallingText text={data.story.mostProductiveMonth.month} by="char" delay={70} step={40} />
                </h3>
                <span className="gloss-sheen animate-box-spin rounded-lg border-2 border-ink bg-pinkPop px-3 py-1 font-mono text-xs font-extrabold uppercase text-white shadow-brut-sm" style={{ animationDelay: "220ms" }}>
                  {data.story.mostProductiveMonth.sharePct}% OF YEAR
                </span>
              </div>
              <p className="mt-3 min-h-[46px] animate-box-up rounded-xl border-[3px] border-ink bg-cream px-4 py-2.5 text-sm font-bold leading-snug text-ink shadow-brut-sm" style={{ animationDelay: "180ms" }}>
                “<TypewriterText text={data.story.mostProductiveMonth.narrative} speed={18} delay={260} />”
              </p>

              <div className="mt-4 h-52 w-full animate-box-up rounded-2xl border-[3px] border-ink bg-cream p-3 shadow-brut" style={{ animationDelay: "260ms" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.rhythm.monthly}>
                    <XAxis
                      dataKey="month"
                      stroke="#0D0D0D"
                      fontSize={10}
                      fontWeight={700}
                      tickLine={false}
                      axisLine={{ stroke: "#0D0D0D", strokeWidth: 2 }}
                    />
                    <Tooltip
                      cursor={{ fill: "#FFE500", opacity: 0.45 }}
                      contentStyle={{
                        background: "#0D0D0D",
                        border: "2px solid #0D0D0D",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: "#C6FF00",
                        fontFamily: "var(--font-jetbrains-mono)",
                      }}
                    />
                    <Bar
                      dataKey={data.rhythm.chartKey}
                      fill="#FF4D8D"
                      stroke="#0D0D0D"
                      strokeWidth={2}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* CARD 5: FAVOURITE PROGRAMMING LANGUAGE CHAPTER */}
          {activeIndex === 4 && (
            <div>
              <span className="gloss-sheen inline-block animate-box-left rounded-md border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-limePop">
                <ScrambleText text="CHAPTER 03 · FAVOURITE LANGUAGE" duration={450} />
              </span>
              <h3 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none text-ink sm:text-5xl">
                <FallingText text={data.story.favoriteLanguage.name} by="char" delay={70} step={42} />
              </h3>
              <p className="mt-2.5 min-h-[42px] animate-box-up rounded-xl border-[3px] border-ink bg-white px-4 py-2 text-xs font-bold leading-5 text-ink shadow-brut-sm sm:text-sm" style={{ animationDelay: "180ms" }}>
                “<TypewriterText text={data.story.favoriteLanguage.narrative} speed={18} delay={260} />”
              </p>

              {data.languages.length > 0 ? (
                <div className="mt-4 animate-box-up rounded-2xl border-[3px] border-ink bg-cream p-4 shadow-brut" style={{ animationDelay: "220ms" }}>
                  <div className="grid items-center gap-3 sm:grid-cols-[140px_1fr]">
                    <div className="mx-auto h-32 w-32">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={data.languages}
                            dataKey="percentage"
                            nameKey="name"
                            innerRadius={32}
                            outerRadius={54}
                            paddingAngle={2}
                            stroke="#0D0D0D"
                            strokeWidth={2.5}
                          >
                            {data.languages.map((l) => (
                              <Cell key={l.name} fill={l.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              background: "#0D0D0D",
                              border: "2px solid #0D0D0D",
                              color: "#FFE500",
                              fontSize: "11px",
                              fontFamily: "var(--font-jetbrains-mono)",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-2">
                      {data.languages.slice(0, 4).map((l, idx) => (
                        <div
                          key={l.name}
                          className={`text-xs ${idx % 2 === 0 ? "animate-box-left" : "animate-box-right"}`}
                          style={{ animationDelay: `${220 + idx * 90}ms` }}
                        >
                          <div className="mb-0.5 flex justify-between font-mono font-bold">
                            <span>{l.name}</span>
                            <span><CountUpNumber value={l.percentage} suffix="%" duration={700} /></span>
                          </div>
                          <div className="h-3 overflow-hidden rounded-[4px] border-2 border-ink bg-white">
                            <div
                              className="candy-bar h-full origin-left animate-bar-grow-x animate-stripe-move"
                              style={{
                                width: `${Math.max(l.percentage, 6)}%`,
                                backgroundColor: l.color,
                                animationDelay: `${280 + idx * 90}ms`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {/* CARD 6: CODING EVOLUTION THROUGHOUT THE YEAR */}
          {activeIndex === 5 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="gloss-sheen inline-block animate-box-left rounded-md border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-yellowPop">
                  <ScrambleText text="CHAPTER 04 · YOUR EVOLUTION" duration={450} />
                </span>
                <span className="gloss-sheen animate-box-right rounded-md border-2 border-ink bg-limePop px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-ink">
                  {data.story.evolution.arcLabel}
                </span>
              </div>

              <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-none text-ink sm:text-4xl">
                <FallingText text={`HOW ${data.year} UNFOLDED`} delay={60} step={70} />
              </h3>

              <div className="mt-4 space-y-2.5">
                {data.story.evolution.quarters.map((q, idx) => (
                  <div
                    key={q.quarter}
                    className={`gloss-sheen rounded-xl border-[3px] border-ink bg-cream p-3 shadow-brut-sm ${
                      idx % 2 === 0 ? "animate-box-left" : "animate-box-right"
                    }`}
                    style={{ animationDelay: `${140 + idx * 110}ms` }}
                  >
                    <div className="flex items-center justify-between font-mono text-xs font-bold text-ink">
                      <span className="flex items-center gap-2">
                        <span
                          className="rounded border-2 border-ink px-1.5 py-0.5 text-[10px]"
                          style={{ backgroundColor: q.color }}
                        >
                          {q.quarter}
                        </span>
                        <span>{q.chapterTitle}</span>
                      </span>
                      <span className="tabular-nums text-[11px]">{q.months}</span>
                    </div>
                    <div className="mt-2 h-3.5 overflow-hidden rounded-[4px] border-2 border-ink bg-white">
                      <div
                        className="candy-bar h-full origin-left animate-bar-grow-x animate-stripe-move"
                        style={{
                          width: `${q.pct}%`,
                          backgroundColor: q.color,
                          animationDelay: `${260 + idx * 110}ms`,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 font-mono text-[10px] font-bold text-neutral-700">{q.line}</p>
                  </div>
                ))}
              </div>

              <p className="mt-3 min-h-[40px] animate-box-up rounded-xl border-[3px] border-ink bg-ink px-4 py-2.5 font-mono text-[11px] font-bold leading-5 text-limePop" style={{ animationDelay: "560ms" }}>
                <TypewriterText text={data.story.evolution.summary} speed={16} delay={420} />
              </p>
            </div>
          )}

          {/* CARD 7: REAL DAY-TO-DAY CONTRIBUTIONS CALENDAR */}
          {activeIndex === 6 && (
            <div>
              <h3 className="mb-3 font-display text-3xl font-extrabold uppercase text-cream sm:text-4xl">
                <FallingText text="CONTRIBUTIONS" by="char" delay={50} step={35} />
              </h3>
              <div className="animate-box-up" style={{ animationDelay: "120ms" }}>
                <ContributionCalendar contributions={data.contributions} compact />
              </div>
            </div>
          )}

          {/* CARD 8: DEVELOPER PERSONALITY + MISSION STICKERS */}
          {activeIndex === 7 && (
            <div className="text-center">
              <span className="gloss-sheen inline-block animate-box-left rounded-md border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-yellowPop">
                <ScrambleText text="CHAPTER 05 · DEVELOPER PERSONALITY" duration={450} />
              </span>
              <h3 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none text-ink sm:text-5xl">
                <FallingText text={data.story.developerPersonality.title} delay={70} step={75} className="justify-center" />
              </h3>

              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {data.story.developerPersonality.traits.map((trait, i) => (
                  <span
                    key={trait}
                    className={`gloss-sheen rounded-lg border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-ink shadow-brut-sm ${
                      i % 2 === 0 ? "animate-box-left" : "animate-box-right"
                    }`}
                    style={{ animationDelay: `${160 + i * 90}ms` }}
                  >
                    ★ {trait}
                  </span>
                ))}
              </div>

              <p className="mx-auto mt-3 min-h-[46px] max-w-md animate-box-up rounded-xl border-[3px] border-ink bg-cream px-4 py-2.5 text-sm font-bold leading-snug text-ink shadow-brut-sm" style={{ animationDelay: "220ms" }}>
                “<TypewriterText text={data.story.developerPersonality.narrative} speed={18} delay={300} />”
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {data.stickers.map((st, idx) => {
                  const isStamped = stamped[st.title];
                  return (
                    <button
                      key={st.title}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setStamped((prev) => ({ ...prev, [st.title]: !prev[st.title] }));
                        playStamp();
                        launchBrutalConfetti(e.currentTarget);
                      }}
                      className={`gloss-sheen animate-box-spin rounded-xl border-[3px] border-ink p-3 text-left transition ${
                        isStamped ? "translate-x-0.5 translate-y-0.5 shadow-none" : "shadow-brut-sm"
                      }`}
                      style={{ backgroundColor: st.color, animationDelay: `${260 + idx * 80}ms` }}
                    >
                      <p className="font-display text-xs font-extrabold uppercase text-ink">
                        {st.emoji} {st.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] font-bold text-ink/80">
                        {isStamped ? "STAMPED ✓" : st.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* CARD 9: MOST ACTIVE REPOSITORY CHAPTER */}
          {activeIndex === 8 && (
            <div>
              <div className="gloss-sheen inline-flex animate-box-left items-center gap-1.5 rounded-md border-2 border-ink bg-yellowPop px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-ink">
                <Trophy size={12} /> <ScrambleText text="CHAPTER 06 · MOST ACTIVE REPO" duration={450} />
              </div>
              <h3 className="mt-2 font-display text-3xl font-extrabold uppercase text-white sm:text-4xl">
                <FallingText text={data.story.mostActiveRepo.name} by="char" delay={60} step={36} />
              </h3>
              <p className="mt-2.5 min-h-[44px] animate-box-up rounded-xl border-[3px] border-ink bg-limePop px-4 py-2.5 text-xs font-bold leading-5 text-ink shadow-brut-sm sm:text-sm" style={{ animationDelay: "160ms" }}>
                “<TypewriterText text={data.story.mostActiveRepo.narrative} speed={18} delay={240} />”
              </p>

              <div className="mt-4 space-y-2.5">
                {data.topRepos.length > 0 ? (
                  data.topRepos.map((repo, idx) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`brut-btn gloss-sheen block rounded-xl bg-cream p-3.5 text-ink ${
                        idx % 2 === 0 ? "animate-box-left" : "animate-box-right"
                      }`}
                      style={{ animationDelay: `${220 + idx * 110}ms` }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="grid h-6 w-6 place-items-center rounded-md border-2 border-ink font-mono text-xs font-bold"
                            style={{ backgroundColor: idx === 0 ? "#FFE500" : idx === 1 ? "#C6FF00" : "#00E5C3" }}
                          >
                            {idx + 1}
                          </span>
                          <span className="font-display text-base font-extrabold">{repo.name}</span>
                        </div>
                        <ExternalLink size={14} strokeWidth={2.5} />
                      </div>
                      <div className="mt-2 flex items-center gap-2.5 font-mono text-[11px] font-bold">
                        {repo.language ? (
                          <span className="rounded border-2 border-ink bg-white px-2 py-0.5">{repo.language}</span>
                        ) : null}
                        <span className="inline-flex items-center gap-1">
                          <Star size={12} className="fill-yellowPop text-ink" />
                          <CountUpNumber value={repo.stars} duration={650} />
                        </span>
                      </div>
                    </a>
                  ))
                ) : null}
              </div>
            </div>
          )}

          {/* CARD 10: ROAST / HYPE + SHARE TO INSTAGRAM & LINKEDIN */}
          {activeIndex === 9 && (
            <div className="text-center">
              <div className="mx-auto mb-3 flex w-fit items-center gap-2">
                <div className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border-2 border-limePop bg-white font-display text-xs font-bold text-ink">
                  {data.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={data.avatarUrl} alt={data.displayName} className="h-full w-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <HeroEmblem id={hero.id} size={32} />
                <span className="font-mono text-xs font-bold uppercase text-limePop">
                  <ScrambleText text={hero.name} duration={420} />
                </span>
              </div>

              <div className="mx-auto inline-flex rounded-xl border-[3px] border-cream bg-neutral-900 p-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setVerdictMode("roast");
                    setLineIndex(0);
                    playStamp();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 font-display text-xs font-bold uppercase transition ${
                    verdictMode === "roast" ? "bg-pinkPop text-white" : "text-neutral-300 hover:text-white"
                  }`}
                >
                  <Flame size={13} /> Roast
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setVerdictMode("hype");
                    setLineIndex(0);
                    playFanfare();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 font-display text-xs font-bold uppercase transition ${
                    verdictMode === "hype" ? "bg-limePop text-ink" : "text-neutral-300 hover:text-white"
                  }`}
                >
                  <Crown size={13} /> Hype
                </button>
              </div>

              <div
                key={`${verdictMode}-${lineIndex}`}
                className={`gloss-sheen mt-3.5 min-h-[126px] animate-box-up rounded-2xl border-[3px] border-cream p-4 text-left ${
                  verdictMode === "roast" ? "bg-pinkPop text-white" : "bg-limePop text-ink"
                }`}
              >
                <span className="inline-flex -rotate-2 items-center gap-1 rounded border-2 border-ink bg-yellowPop px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">
                  <ShieldAlert size={11} />
                  <ScrambleText
                    text={verdictMode === "roast" ? "S.H.I.E.L.D. ROAST" : "AVENGER CERTIFIED"}
                    duration={360}
                  />
                </span>
                <p className="mt-2.5 font-display text-lg font-extrabold leading-snug sm:text-xl">
                  “<TypewriterText text={verdictLine} speed={20} delay={120} />”
                </p>
              </div>

              {/* Direct Instagram & LinkedIn Card Share */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={sharing}
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleShareInstagram();
                  }}
                  className="brut-btn gloss-sheen animate-box-left inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF4D8D] to-[#FFE500] px-3 py-2.5 font-display text-xs font-extrabold uppercase text-ink disabled:opacity-60"
                  style={{ animationDelay: "180ms" }}
                >
                  <Instagram size={15} /> Instagram Story
                </button>
                <button
                  type="button"
                  disabled={sharing}
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleShareLinkedIn();
                  }}
                  className="brut-btn gloss-sheen animate-box-right inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A66C2] px-3 py-2.5 font-display text-xs font-extrabold uppercase text-white disabled:opacity-60"
                  style={{ animationDelay: "180ms" }}
                >
                  <Linkedin size={15} /> LinkedIn Card
                </button>
              </div>

              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLineIndex((i) => i + 1);
                    playClick();
                  }}
                  className="brut-btn animate-box-up flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-yellowPop px-3 py-2 font-display text-xs font-bold uppercase text-ink"
                  style={{ animationDelay: "280ms" }}
                >
                  <Dices size={14} /> Reroll
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleCopy();
                  }}
                  className="brut-btn animate-box-up flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 font-display text-xs font-bold uppercase text-ink"
                  style={{ animationDelay: "350ms" }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied!" : "Copy Text"}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    replayStory();
                  }}
                  className="brut-btn animate-box-up inline-flex items-center justify-center gap-1.5 rounded-xl bg-limePop px-3 py-2 font-display text-xs font-bold uppercase text-ink"
                  style={{ animationDelay: "420ms" }}
                >
                  <RotateCcw size={14} />
                </button>
              </div>

              {fullScreen && onClose ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                  }}
                  className="mt-3 font-mono text-[11px] font-bold uppercase underline text-limePop"
                >
                  Exit to Full Calendar &amp; Card Studio →
                </button>
              ) : null}
            </div>
          )}
        </div>

        {/* BOTTOM BAR */}
        <div className="relative z-20 mx-auto w-full max-w-4xl pt-2">
          {fullScreen ? (
            <div className="mb-3 flex items-center justify-center gap-2">
              {REACTION_EMOJIS.map((emoji, rIdx) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fireReaction(emoji);
                  }}
                  aria-label={`React ${emoji}`}
                  className="animate-float-chip grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white/95 text-lg shadow-brut-sm transition hover:-translate-y-1 active:scale-90"
                  style={{ animationDelay: `${rIdx * 180}ms` }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="brut-btn inline-flex items-center gap-1 rounded-lg bg-white px-3.5 py-2 font-display text-xs font-bold uppercase text-ink"
            >
              <ChevronLeft size={15} strokeWidth={3} /> Back
            </button>

            <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
              {isHeld ? "PAUSED" : current.label}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className={`brut-btn inline-flex items-center gap-1 rounded-lg px-3.5 py-2 font-display text-xs font-bold uppercase ${
                current.isDark ? "bg-limePop text-ink" : "bg-ink text-limePop"
              }`}
            >
              {activeIndex === slideCount - 1 && fullScreen ? "Done" : "Next"}{" "}
              <ChevronRight size={15} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BigStat({
  label,
  value,
  numericValue,
  scramble = false,
  bg,
  light = false,
  cls = "",
  delay,
}: {
  label: string;
  value?: string;
  numericValue?: number;
  scramble?: boolean;
  bg: string;
  light?: boolean;
  cls?: string;
  delay?: string;
}) {
  return (
    <div
      className={`${cls} gloss-sheen rounded-2xl border-[3px] border-ink p-4 shadow-brut-sm ${
        light ? "text-white" : "text-ink"
      }`}
      style={{ backgroundColor: bg, animationDelay: delay }}
    >
      <p className="font-mono text-[10px] font-bold uppercase opacity-80">{label}</p>
      <p className="mt-1 truncate font-display text-3xl font-extrabold tabular-nums sm:text-4xl">
        {typeof numericValue === "number" ? (
          <CountUpNumber value={numericValue} />
        ) : scramble && value ? (
          <ScrambleText text={value} duration={540} />
        ) : (
          value
        )}
      </p>
    </div>
  );
}
