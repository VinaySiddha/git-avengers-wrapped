import { HeroEmblem } from "@/components/HeroEmblem";
import { AVENGERS_ROSTER } from "@/lib/wrapped/avengers";

export default function HeroesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <h1 className="mb-8 font-display text-5xl font-extrabold uppercase tracking-tight text-ink">
        20 HEROES
      </h1>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {AVENGERS_ROSTER.map((hero) => (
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
                  style={{ backgroundColor: hero.accent, color: hero.badgeText }}
                >
                  {hero.codename}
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
        ))}
      </div>
    </main>
  );
}
