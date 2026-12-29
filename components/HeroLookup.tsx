"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Github } from "lucide-react";
import { useSound } from "./SoundEngine";

const QUICK_PICKS = ["torvalds", "gaearon", "yyx990803", "sindresorhus", "octocat"];

export function HeroLookup({ centered = false }: { centered?: boolean }) {
  const [username, setUsername] = useState("");
  const router = useRouter();
  const { unlockAudio } = useSound();

  const handleGo = (raw?: string) => {
    const clean = (raw ?? username).trim().replace(/^@/, "");
    if (!clean) return;
    // Unlock audio context inside click gesture (no song on homepage — only whoosh & story!)
    unlockAudio();
    router.push(`/u/${encodeURIComponent(clean)}`);
  };

  return (
    <div className={`w-full max-w-xl ${centered ? "mx-auto" : ""}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGo();
        }}
        className="flex flex-col gap-2.5 sm:flex-row"
      >
        <div className="brut-card flex flex-1 items-center gap-2.5 rounded-xl bg-white px-4 py-3.5">
          <Github size={20} className="shrink-0 text-ink" strokeWidth={2.5} />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="github username"
            aria-label="GitHub username"
            required
            className="w-full bg-transparent font-mono text-sm font-bold text-ink placeholder:text-neutral-400 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={!username.trim()}
          className="brut-btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-limePop px-7 py-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-ink disabled:cursor-not-allowed disabled:opacity-55"
        >
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer-sweep" />
          <span className="relative flex items-center gap-2">
            Assemble <ArrowRight size={17} strokeWidth={3} />
          </span>
        </button>
      </form>

      <div className={`mt-4 flex flex-wrap items-center gap-2 ${centered ? "justify-center" : ""}`}>
        {QUICK_PICKS.map((handle) => (
          <button
            key={handle}
            type="button"
            onClick={() => handleGo(handle)}
            className="rounded-md border-2 border-ink bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#0D0D0D] transition hover:-translate-y-0.5 hover:bg-yellowPop"
          >
            @{handle}
          </button>
        ))}
      </div>
    </div>
  );
}
