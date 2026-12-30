"use client";

import { MotionBackdrop } from "./MotionBackdrop";

/**
 * Spotify Wrapped-style live video backdrop for Story cards:
 * combines moving background typography ribbons, drifting animated color blocks,
 * pulsing beat rings, and the kinetic particle canvas.
 */
export function StoryMotionStage({
  ribbonText,
  accent,
  isDark,
  slideIndex,
  fullScreen = false,
}: {
  ribbonText: string;
  accent: string;
  isDark: boolean;
  slideIndex: number;
  fullScreen?: boolean;
}) {
  const repeated = Array.from({ length: 8 }, () => ribbonText);
  const blockColors = [accent, "#C6FF00", "#FFE500", "#FF4D8D", "#00E5C3"];
  const c1 = blockColors[slideIndex % blockColors.length];
  const c2 = blockColors[(slideIndex + 2) % blockColors.length];
  const c3 = blockColors[(slideIndex + 3) % blockColors.length];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base kinetic particle canvas */}
      <MotionBackdrop
        scene="story"
        dark={isDark}
        accentColors={[accent, "#C6FF00", "#FFE500", "#FF4D8D", "#00E5C3"]}
      />

      {/* Pulsing concentric beat spotlight rings behind the centerpiece */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className={`animate-beat-pulse rounded-full border-[5px] ${
            fullScreen ? "h-[460px] w-[460px] sm:h-[620px] sm:w-[620px]" : "h-[340px] w-[340px]"
          }`}
          style={{ borderColor: isDark ? "rgba(255,255,255,0.16)" : "rgba(13,13,13,0.14)" }}
        />
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className={`animate-beat-pulse rounded-full border-[3px] ${
            fullScreen ? "h-[320px] w-[320px] sm:h-[440px] sm:w-[440px]" : "h-[240px] w-[240px]"
          }`}
          style={{
            borderColor: c1,
            opacity: 0.25,
            animationDelay: "450ms",
          }}
        />
      </div>

      {/* Drifting oversized Neo-Brutalist color blocks */}
      <div
        className={`animate-drift-a absolute rounded-3xl border-[4px] border-ink shadow-brut ${
          fullScreen ? "-left-12 top-24 h-36 w-36 sm:h-48 sm:w-48" : "-left-8 top-16 h-24 w-24"
        }`}
        style={{ backgroundColor: c1, opacity: isDark ? 0.22 : 0.28 }}
      />
      <div
        className={`animate-drift-b absolute rounded-3xl border-[4px] border-ink shadow-brut ${
          fullScreen ? "-right-10 bottom-24 h-40 w-40 sm:h-52 sm:w-52" : "-right-8 bottom-20 h-28 w-28"
        }`}
        style={{ backgroundColor: c2, opacity: isDark ? 0.22 : 0.28 }}
      />
      <div
        className={`animate-drift-a absolute rounded-full border-[4px] border-ink ${
          fullScreen ? "right-12 top-20 h-20 w-20 sm:h-28 sm:w-28" : "right-6 top-14 h-14 w-14"
        }`}
        style={{ backgroundColor: c3, opacity: isDark ? 0.25 : 0.3, animationDelay: "1200ms" }}
      />

      {/* Giant continuous moving background typography ribbons (Spotify Wrapped vibe!) */}
      <div
        className={`absolute -left-[10%] w-[120%] -rotate-6 overflow-hidden ${
          fullScreen ? "top-[14%]" : "top-[12%]"
        }`}
        style={{ opacity: isDark ? 0.13 : 0.11 }}
      >
        <div className="flex w-max animate-ribbon-left whitespace-nowrap font-display text-6xl font-extrabold uppercase tracking-tight sm:text-8xl">
          {repeated.map((txt, idx) => (
            <span key={idx} className="mx-6">
              {txt} ★
            </span>
          ))}
        </div>
      </div>

      <div
        className={`absolute -left-[10%] w-[120%] -rotate-6 overflow-hidden ${
          fullScreen ? "bottom-[16%]" : "bottom-[14%]"
        }`}
        style={{ opacity: isDark ? 0.13 : 0.11 }}
      >
        <div className="flex w-max animate-ribbon-right whitespace-nowrap font-display text-6xl font-extrabold uppercase tracking-tight sm:text-8xl">
          {repeated.map((txt, idx) => (
            <span key={idx} className="mx-6">
              {txt} ⚡
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
