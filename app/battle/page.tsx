import { BattleArena } from "@/components/BattleArena";

export default function BattlePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6">
      <h1 className="mb-6 font-display text-5xl font-extrabold uppercase tracking-tight text-ink">
        CODE BATTLE
      </h1>
      <BattleArena />
    </main>
  );
}
