"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Shield, Swords } from "lucide-react";
import { BrandLogoMark } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-cream/95 px-4 py-3 backdrop-blur-sm sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-base font-extrabold uppercase tracking-tight text-ink sm:text-xl"
        >
          <BrandLogoMark
            size={38}
            className="h-9 w-9 -rotate-3 rounded-lg border-[3px] border-ink shadow-brut-sm transition group-hover:rotate-0"
          />
          <span>
            GIT<span className="text-cobaltPop">AVENGERS</span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/heroes"
            className={`brut-btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider sm:px-3.5 ${
              pathname === "/heroes" ? "bg-cobaltPop text-white" : "bg-white text-ink"
            }`}
          >
            <Shield size={13} strokeWidth={2.8} />
            <span className="hidden sm:inline">Heroes</span>
          </Link>

          <Link
            href="/battle"
            className={`brut-btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider sm:px-3.5 ${
              pathname === "/battle" ? "bg-pinkPop text-white" : "bg-white text-ink"
            }`}
          >
            <Swords size={13} strokeWidth={2.8} />
            <span className="hidden sm:inline">Battle</span>
          </Link>

          <Link
            href="/dashboard"
            className={`brut-btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider sm:px-3.5 ${
              pathname === "/dashboard" ? "bg-mintPop text-ink" : "bg-ink text-limePop"
            }`}
          >
            <Bookmark size={13} strokeWidth={2.8} />
            <span className="hidden sm:inline">Archive</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
