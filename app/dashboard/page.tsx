"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Trash2 } from "lucide-react";
import { HeroEmblem } from "@/components/HeroEmblem";
import { HeroLookup } from "@/components/HeroLookup";
import {
  readHeroArchive,
  removeHeroFromArchive,
  type ArchivedHero,
} from "@/lib/wrapped/archive";

export default function ArchivePage() {
  const [items, setItems] = useState<ArchivedHero[]>([]);

  useEffect(() => {
    setItems(readHeroArchive());
  }, []);

  const handleRemove = (username: string) => {
    setItems(removeHeroFromArchive(username));
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <h1 className="mb-8 font-display text-5xl font-extrabold uppercase tracking-tight text-ink">
        ARCHIVE
      </h1>

      {items.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.username}
              className="brut-card flex flex-col justify-between rounded-2xl p-5"
              style={{
                backgroundColor: item.avengerBg,
                color: item.avengerText,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-full border-[3px] border-ink bg-white font-display text-sm font-extrabold text-ink shadow-brut-sm">
                      {item.avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.avatarUrl}
                          alt={item.displayName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        item.displayName.slice(0, 2).toUpperCase()
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 rounded-full border border-ink bg-white p-[1px]">
                      <HeroEmblem id={item.avengerId} size={18} />
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase opacity-90">
                      {item.avengerName}
                    </p>
                    <h2 className="font-display text-2xl font-extrabold leading-none">
                      @{item.username}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(item.username)}
                  aria-label={`Remove @${item.username}`}
                  className="rounded-lg border-2 border-ink bg-white p-1.5 text-ink hover:bg-pinkPop hover:text-white"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px] font-bold">
                <div className="rounded-lg border-2 border-ink bg-white p-2 text-center text-ink">
                  <p className="text-neutral-500">REPOS</p>
                  <p className="text-sm">{item.publicRepos}</p>
                </div>
                <div className="rounded-lg border-2 border-ink bg-white p-2 text-center text-ink">
                  <p className="text-neutral-500">STARS</p>
                  <p className="text-sm">{item.totalStars}</p>
                </div>
                <div className="rounded-lg border-2 border-ink bg-white p-2 text-center text-ink">
                  <p className="text-neutral-500">XP</p>
                  <p className="text-sm">{item.powerScore}</p>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <Link
                  href={`/u/${encodeURIComponent(item.username)}`}
                  className="brut-btn inline-flex items-center gap-1 rounded-lg bg-white px-3.5 py-1.5 font-display text-xs font-bold uppercase text-ink"
                >
                  Open <ExternalLink size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="brut-card-lg rounded-2xl bg-white p-8">
          <HeroLookup />
        </div>
      )}
    </main>
  );
}
