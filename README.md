# GIT AVENGERS — Wrapped

A clean, zero-login Neo-Brutalist GitHub Wrapped studio. Enter any GitHub username to match an Avengers hero persona, play a cinematic warp-speed reveal with a synthesized whoosh sound, watch a 10-card full-screen Instagram Story with music, explore real day-to-day contributions, battle in 1v1 Civil War mode, and export LinkedIn & Instagram PNG cards.

## Features

- **Direct Username Lookup (`/`)** — No GitHub login required.
- **Cinematic Reveal & Whoosh Audio** — Warp-speed 3-phase intro leading directly into the Story soundtrack (`HERO THEME`, `HYPERDRIVE`, `NIGHT CODER`).
- **10-Card Full-Screen Instagram Story** — Progress bars, tap left/right, hold-to-pause, emoji reactions, kinetic falling/typewriter/scramble text, and live motion canvas backgrounds.
- **Real 365-Day Contribution Calendar** — Week-by-week animated `REPLAY YEAR` timelapse, weekday consistency bars, streaks, and hover/click day inspector.
- **40 Marvel Characters + Gemini AI Casting (`/heroes`)** — Dynamically assigns from **20 Avengers**, **10 Endgame/Doomsday heroes** (Mister Fantastic, Invisible Woman, Human Torch, The Thing, Shang-Chi, Moon Knight, Deadpool, Wolverine, Sentry, Daredevil), and **10 iconic Villains** (**Doctor Doom, Thanos, Loki, Ultron, Kang, Killmonger, Green Goblin, Magneto, Hela, Venom**) using **Gemini 2.5 Flash** (`GEMINI_API_KEY`). Automatically falls back to deterministic matching if `GEMINI_API_KEY` is unset.
- **1v1 Civil War Battle (`/battle`)** — Head-to-head live stat showdown.
- **Share Studio** — Exports real-avatar PNG cards for **LinkedIn (`1200×630`)**, **Instagram Story (`1080×1920`)**, and **Feed (`1080×1080`)**.
- **Local Hero Archive (`/dashboard`)** — Saves unwrapped usernames in `localStorage`.

## Environment

Optional server-side key for dynamic Gemini AI hero casting (set in `.env.local` or Vercel Environment Variables):

```bash
GEMINI_API_KEY=your_key_here
```

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
```
