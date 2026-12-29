"use client";

import { useRef, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  Instagram,
  Linkedin,
  Square,
} from "lucide-react";
import { launchBrutalConfetti } from "@/lib/confetti";
import {
  buildInstagramCaption,
  buildLinkedInCaption,
  renderShareCardBlob,
  triggerBlobDownload,
  type ExportFormat,
} from "@/lib/wrapped/share";
import { HeroEmblem } from "./HeroEmblem";
import { useSound } from "./SoundEngine";
import type { WrappedData } from "@/lib/wrapped/types";

const HEAT_COLORS = ["#ECEAE0", "#00E5C3", "#C6FF00", "#FFE500", "#FF4D8D"];

export function CardStudio({ data }: { data: WrappedData }) {
  const { hero, matchPercent } = data.avenger;

  const themes = [
    { id: "hero", name: hero.name, bg: hero.bg, accent: hero.accent, ink: hero.text },
    { id: "lime", name: "Acid Lime", bg: "#C6FF00", accent: "#FF4D8D", ink: "#0D0D0D" },
    { id: "yellow", name: "Electric", bg: "#FFE500", accent: "#3B5BFF", ink: "#0D0D0D" },
    { id: "mint", name: "Arcade Mint", bg: "#00E5C3", accent: "#FFE500", ink: "#0D0D0D" },
    { id: "ink", name: "Dark Ink", bg: "#0D0D0D", accent: "#C6FF00", ink: "#FFFDF5" },
  ];

  const [format, setFormat] = useState<ExportFormat>("linkedin");
  const [themeId, setThemeId] = useState<string>("hero");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);
  const btnRef = useRef<HTMLDivElement>(null);
  const { playClick, playFanfare } = useSound();

  const theme = themes.find((t) => t.id === themeId) ?? themes[0];
  const initials = data.displayName.slice(0, 2).toUpperCase();

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/u/${encodeURIComponent(data.username)}`
      : `https://github.com/${data.username}`;

  const markdownSnippet = `<!-- Git Avengers ${data.year} -->\n🦸 **@${data.username}** matched **${hero.name}** (${matchPercent}%)\n${data.stats.primaryLabel}: **${data.stats.primaryValue.toLocaleString()}** | ${data.stats.secondaryLabel}: **${data.stats.secondaryValue.toLocaleString()}** | Stack: **${data.stats.quaternaryValue}**`;

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleDownload = async (targetFormat = format) => {
    setBusy(true);
    try {
      const blob = await renderShareCardBlob(data, targetFormat, theme);
      if (!blob) return;
      triggerBlobDownload(blob, `git-avengers-${data.username}-${targetFormat}.png`);
      showToast(`Downloaded ${targetFormat.toUpperCase()} PNG with your profile photo!`);
      launchBrutalConfetti(btnRef.current);
      playFanfare();
    } finally {
      setBusy(false);
    }
  };

  const handleShareInstagram = async () => {
    setBusy(true);
    try {
      const blob = await renderShareCardBlob(data, "instagram", theme);
      if (!blob) return;
      const caption = buildInstagramCaption(data);
      const file = new File([blob], `git-avengers-${data.username}-instagram.png`, {
        type: "image/png",
      });
      try {
        await navigator.clipboard.writeText(caption);
      } catch {
        // Ignore
      }
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Git Avengers Story", text: caption });
        showToast("Opening share sheet — choose Instagram Stories!");
      } else {
        triggerBlobDownload(blob, file.name);
        showToast("1080×1920 Story PNG saved + caption copied!");
      }
      launchBrutalConfetti(btnRef.current);
      playFanfare();
    } finally {
      setBusy(false);
    }
  };

  const handleShareLinkedIn = async () => {
    setBusy(true);
    try {
      const caption = buildLinkedInCaption(data, shareUrl);
      try {
        await navigator.clipboard.writeText(caption);
      } catch {
        // Ignore
      }
      const blob = await renderShareCardBlob(data, "linkedin", theme);
      if (blob) {
        triggerBlobDownload(blob, `git-avengers-${data.username}-linkedin.png`);
      }
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
        "_blank",
        "noopener,noreferrer"
      );
      showToast("1200×630 LinkedIn Card downloaded + post text copied!");
      launchBrutalConfetti(btnRef.current);
      playFanfare();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[.95fr_1.1fr]">
      {/* Controls */}
      <div ref={btnRef} className="brut-card rounded-2xl bg-white p-6">
        <h3 className="font-display text-3xl font-extrabold uppercase text-ink">
          Share Card
        </h3>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {(
            [
              { id: "linkedin", label: "LinkedIn", sub: "1200×630", icon: <Linkedin size={16} /> },
              { id: "instagram", label: "IG Story", sub: "1080×1920", icon: <Instagram size={16} /> },
              { id: "square", label: "Feed Post", sub: "1080×1080", icon: <Square size={16} /> },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFormat(item.id);
                playClick();
              }}
              className={`brut-btn flex flex-col items-center gap-1 rounded-xl py-3 ${
                format === item.id ? "bg-ink text-limePop" : "bg-cream text-ink"
              }`}
            >
              {item.icon}
              <span className="font-display text-xs font-extrabold uppercase">{item.label}</span>
              <span className="font-mono text-[9px] opacity-75">{item.sub}</span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setThemeId(t.id);
                playClick();
              }}
              className={`brut-btn inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-[11px] font-bold ${
                themeId === t.id ? "bg-ink text-white" : "bg-white text-ink"
              }`}
            >
              <span className="h-3.5 w-3.5 rounded-sm border-2 border-ink" style={{ backgroundColor: t.bg }} />
              {t.name}
            </button>
          ))}
        </div>

        {/* Social Share Buttons */}
        <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleShareLinkedIn()}
            className="brut-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-3 font-display text-xs font-extrabold uppercase text-white disabled:opacity-60"
          >
            <Linkedin size={16} /> Share to LinkedIn
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleShareInstagram()}
            className="brut-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF4D8D] to-[#FFE500] px-4 py-3 font-display text-xs font-extrabold uppercase text-ink disabled:opacity-60"
          >
            <Instagram size={16} /> Share to Instagram
          </button>
        </div>

        <div className="mt-2.5 flex gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleDownload()}
            className="brut-btn flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-limePop px-5 py-3 font-display text-xs font-extrabold uppercase text-ink disabled:opacity-60"
          >
            <Download size={15} /> Download {format.toUpperCase()} PNG
          </button>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(markdownSnippet);
                setCopiedMd(true);
                window.setTimeout(() => setCopiedMd(false), 2000);
              } catch {
                // Ignore
              }
            }}
            className="brut-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-3 font-display text-xs font-bold uppercase text-ink"
          >
            {copiedMd ? <Check size={14} /> : <Code2 size={14} />}
            {copiedMd ? "Copied" : "MD"}
          </button>
        </div>

        {toast ? (
          <div className="mt-4 rounded-xl border-2 border-ink bg-limePop px-4 py-2.5 font-mono text-xs font-bold text-ink">
            ✓ {toast}
          </div>
        ) : null}

        <div className="mt-4 rounded-xl border-2 border-ink bg-cream p-3 font-mono text-[10px] leading-5 text-neutral-700">
          <div className="mb-1 flex items-center justify-between font-bold text-ink">
            <span>README SNIPPET</span>
            <Copy size={11} />
          </div>
          <pre className="whitespace-pre-wrap break-all">{markdownSnippet}</pre>
        </div>
      </div>

      {/* Live Preview */}
      <div className="flex justify-center">
        {format === "linkedin" ? (
          <div
            className="brut-card-lg w-full rounded-2xl p-4"
            style={{ backgroundColor: theme.bg }}
          >
            <div className="grid overflow-hidden rounded-2xl border-[3px] border-ink bg-cream sm:grid-cols-[.82fr_1.18fr]">
              <div
                className="flex flex-col items-center justify-center border-b-[3px] border-ink p-5 text-center sm:border-b-0 sm:border-r-[3px]"
                style={{ backgroundColor: hero.bg, color: hero.text }}
              >
                <div className="relative">
                  <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full border-[4px] border-ink bg-white font-display text-3xl font-extrabold text-ink shadow-brut-sm">
                    {data.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={data.avatarUrl} alt={data.displayName} className="h-full w-full object-cover" />
                    ) : (
                      initials
                    )}
                  </div>
                  <div className="absolute -bottom-1 -right-2 rounded-full border-2 border-ink bg-white p-0.5">
                    <HeroEmblem id={hero.id} size={28} />
                  </div>
                </div>
                <span
                  className="mt-3 rounded-md border-2 border-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase"
                  style={{ backgroundColor: hero.accent, color: hero.badgeText }}
                >
                  {hero.name} · {matchPercent}%
                </span>
                <p className="mt-1.5 font-mono text-xs font-bold">@{data.username}</p>
              </div>

              <div className="p-5 text-ink">
                <span className="rounded bg-ink px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-limePop">
                  GIT AVENGERS · {data.year}
                </span>
                <h4 className="mt-2 font-display text-2xl font-extrabold leading-tight">
                  {data.displayName}
                </h4>
                <p className="mt-1 text-xs text-neutral-600">“{hero.tagline}”</p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <MiniKpi label={data.stats.primaryLabel} val={data.stats.primaryValue.toLocaleString()} bg="#FFE500" />
                  <MiniKpi label={data.stats.secondaryLabel} val={data.stats.secondaryValue.toLocaleString()} bg="#C6FF00" />
                  <MiniKpi label={data.stats.tertiaryLabel} val={data.stats.tertiaryValue.toLocaleString()} bg="#00E5C3" />
                  <MiniKpi label="Top Stack" val={data.stats.quaternaryValue} bg="#FF4D8D" light />
                </div>

                <div className="mt-3 flex gap-[3px]">
                  {data.heatmap.slice(-24).map((lvl, i) => (
                    <span
                      key={i}
                      className="h-3 flex-1 rounded-[2px] border border-ink"
                      style={{ backgroundColor: HEAT_COLORS[lvl] ?? HEAT_COLORS[0] }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="brut-card-lg w-full max-w-[360px] rounded-2xl p-4"
            style={{ backgroundColor: theme.bg }}
          >
            <div className="rounded-2xl border-[3px] border-ink bg-cream p-5 text-center text-ink">
              <span className="inline-block rounded bg-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-limePop">
                GIT AVENGERS · {data.year}
              </span>

              <div className="relative mx-auto mt-4 w-fit">
                <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full border-[4px] border-ink bg-white font-display text-3xl font-extrabold text-ink shadow-brut-sm">
                  {data.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={data.avatarUrl} alt={data.displayName} className="h-full w-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <div className="absolute -bottom-1 -right-2 rounded-full border-2 border-ink bg-white p-0.5">
                  <HeroEmblem id={hero.id} size={28} />
                </div>
              </div>

              <h4 className="mt-3 font-display text-2xl font-extrabold">{data.displayName}</h4>
              <p className="font-mono text-xs font-bold text-cobaltPop">@{data.username}</p>

              <div
                className="mt-3 rounded-xl border-[3px] border-ink px-3 py-2 font-display text-xl font-extrabold uppercase"
                style={{ backgroundColor: hero.bg, color: hero.text }}
              >
                {hero.name} ({matchPercent}%)
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-left">
                <MiniKpi label={data.stats.primaryLabel} val={data.stats.primaryValue.toLocaleString()} bg="#FFE500" />
                <MiniKpi label={data.stats.secondaryLabel} val={data.stats.secondaryValue.toLocaleString()} bg="#C6FF00" />
                <MiniKpi label={data.stats.tertiaryLabel} val={data.stats.tertiaryValue.toLocaleString()} bg="#00E5C3" />
                <MiniKpi label="Top Stack" val={data.stats.quaternaryValue} bg="#FF4D8D" light />
              </div>

              {format === "instagram" ? (
                <>
                  <div className="mt-3 rounded-xl border-2 border-ink bg-ink p-3 text-left">
                    <p className="mb-1.5 font-mono text-[8px] font-bold uppercase text-limePop">
                      DAY-TO-DAY CONTRIBUTIONS
                    </p>
                    <div className="grid grid-cols-12 gap-1">
                      {data.heatmap.slice(-36).map((lvl, i) => (
                        <span
                          key={i}
                          className="aspect-square rounded-[2px]"
                          style={{ backgroundColor: HEAT_COLORS[lvl] ?? HEAT_COLORS[0] }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 rounded-xl border-2 border-ink bg-yellowPop p-3 text-left font-display text-xs font-bold">
                    “{data.hypeLines[0]}”
                  </div>
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniKpi({
  label,
  val,
  bg,
  light = false,
}: {
  label: string;
  val: string;
  bg: string;
  light?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border-2 border-ink p-2.5 ${light ? "text-white" : "text-ink"}`}
      style={{ backgroundColor: bg }}
    >
      <p className="font-mono text-[8px] font-bold uppercase opacity-80">{label}</p>
      <p className="truncate font-display text-lg font-extrabold tabular-nums">{val}</p>
    </div>
  );
}
