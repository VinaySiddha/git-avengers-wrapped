export function MarqueeTicker({
  items = [
    "NO GITHUB LOGIN NEEDED",
    "AVENGERS DEVELOPER MATCH",
    "IRON MAN · THOR · SPIDER-MAN · HULK",
    "DOCTOR STRANGE · BLACK PANTHER · CAP · WIDOW",
    "CIVIL WAR 1V1 CODE BATTLE",
    "EXPORT PNG RECEIPT & HERO ID",
    "S.H.I.E.L.D. ROAST OR HYPE",
  ],
}: {
  items?: string[];
}) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y-[3px] border-ink bg-limePop py-2.5 text-ink">
      <div className="flex w-max animate-marquee items-center gap-6 whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.14em] sm:text-sm">
        {row.map((item, idx) => (
          <span key={idx} className="flex items-center gap-6">
            <span>{item}</span>
            <span className="inline-block h-2.5 w-2.5 rotate-45 border-2 border-ink bg-pinkPop" />
          </span>
        ))}
      </div>
    </div>
  );
}
