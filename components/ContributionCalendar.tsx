"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Flame, Pause, Play, Sparkles, Zap } from "lucide-react";
import { formatShortDate } from "@/lib/wrapped/contributions";
import type { ContributionSummary, DailyContribution } from "@/lib/wrapped/types";

const LEVEL_COLORS = ["#1E2433", "#00E5C3", "#C6FF00", "#FFE500", "#FF4D8D"];
const LEVEL_LABELS = ["REST", "WARMUP", "COOKING", "ON FIRE", "BEAST"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_NAMES = ["S", "M", "T", "W", "T", "F", "S"];

export function ContributionCalendar({
  contributions,
  compact = false,
}: {
  contributions: ContributionSummary;
  compact?: boolean;
}) {
  const [selected, setSelected] = useState<DailyContribution | null>(
    contributions.bestDay
      ? contributions.days.find((d) => d.date === contributions.bestDay?.date) ?? null
      : null
  );
  const [timelapsePlaying, setTimelapsePlaying] = useState(false);
  const [visibleWeekLimit, setVisibleWeekLimit] = useState<number>(999);

  // Organize days into real Sunday-Saturday week columns + weekday totals
  const { weeks, monthLabels, weekdayTotals, maxWeekday } = useMemo(() => {
    const sourceDays = compact ? contributions.days.slice(-140) : contributions.days;
    if (sourceDays.length === 0) {
      return { weeks: [], monthLabels: [], weekdayTotals: new Array(7).fill(0), maxWeekday: 1 };
    }

    const wdTotals = new Array<number>(7).fill(0);
    for (const day of contributions.days) {
      const d = new Date(`${day.date}T12:00:00Z`);
      if (!Number.isNaN(d.getTime())) {
        wdTotals[d.getUTCDay()] += day.count;
      }
    }

    const cols: (DailyContribution | null)[][] = [];
    const firstDate = new Date(`${sourceDays[0].date}T12:00:00Z`);
    const leadingBlanks = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();

    let currentWeek: (DailyContribution | null)[] = new Array(leadingBlanks).fill(null);
    for (const day of sourceDays) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        cols.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      cols.push(currentWeek);
    }

    const labels: { colIndex: number; label: string }[] = [];
    let lastMonth = -1;
    cols.forEach((week, colIdx) => {
      const firstReal = week.find(Boolean);
      if (!firstReal) return;
      const m = new Date(`${firstReal.date}T12:00:00Z`).getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ colIndex: colIdx, label: MONTHS[m] });
        lastMonth = m;
      }
    });

    return {
      weeks: cols,
      monthLabels: labels,
      weekdayTotals: wdTotals,
      maxWeekday: Math.max(...wdTotals, 1),
    };
  }, [contributions.days, compact]);

  // Animated timelapse playback across weeks
  useEffect(() => {
    if (!timelapsePlaying || weeks.length === 0) return;
    const t = window.setInterval(() => {
      setVisibleWeekLimit((prev) => {
        if (prev >= weeks.length) {
          setTimelapsePlaying(false);
          return weeks.length;
        }
        const activeWeek = weeks[prev];
        const peakInWeek = activeWeek?.find((d) => d && d.count > 0) ?? activeWeek?.find(Boolean);
        if (peakInWeek) setSelected(peakInWeek);
        return prev + 1;
      });
    }, 85);
    return () => window.clearInterval(t);
  }, [timelapsePlaying, weeks]);

  const toggleTimelapse = () => {
    if (timelapsePlaying) {
      setTimelapsePlaying(false);
    } else {
      setVisibleWeekLimit(1);
      setTimelapsePlaying(true);
    }
  };

  if (weeks.length === 0) {
    return (
      <div className="rounded-2xl border-[3px] border-cream bg-black/40 p-6 text-center font-mono text-xs text-neutral-300">
        —
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* KPI pills */}
      <div className={`grid gap-2 ${compact ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-5"}`}>
        <StatPill icon={<Zap size={12} />} label="TOTAL" value={contributions.totalContributions.toLocaleString()} bg="#C6FF00" />
        <StatPill icon={<CalendarDays size={12} />} label="ACTIVE DAYS" value={String(contributions.activeDays)} bg="#00E5C3" />
        <StatPill icon={<Flame size={12} />} label="BEST STREAK" value={`${contributions.longestStreak}d`} bg="#FFE500" />
        <StatPill icon={<Sparkles size={12} />} label="CURRENT" value={`${contributions.currentStreak}d`} bg="#FF4D8D" light />
        {!compact ? (
          <StatPill icon={<Flame size={12} />} label="TOP DAY" value={contributions.busiestWeekday} bg="#FFFFFF" />
        ) : null}
      </div>

      {/* Animated calendar frame */}
      <div className="rounded-2xl border-[3px] border-cream bg-[#090C14] p-4 shadow-brut">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleTimelapse();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-limePop px-3 py-1 font-mono text-[10px] font-bold uppercase text-ink shadow-[2px_2px_0_#FFFDF5] transition hover:-translate-y-0.5"
          >
            {timelapsePlaying ? <Pause size={11} strokeWidth={3} /> : <Play size={11} strokeWidth={3} className="ml-0.5" />}
            {timelapsePlaying
              ? `WK ${Math.min(visibleWeekLimit, weeks.length)}/${weeks.length}`
              : "REPLAY YEAR"}
          </button>

          <div className="flex items-center gap-1 font-mono text-[9px] text-neutral-400">
            {LEVEL_COLORS.map((col, idx) => (
              <span
                key={idx}
                className="h-3 w-3 rounded-[3px] border border-black"
                style={{ backgroundColor: col }}
              />
            ))}
          </div>
        </div>

        {/* Scrollable calendar grid with wave animation */}
        <div className="brut-scroll overflow-x-auto pb-2">
          <div className="inline-flex flex-col gap-1">
            <div className="flex pl-7 font-mono text-[9px] font-bold uppercase text-neutral-400">
              {weeks.map((_, colIdx) => {
                const match = monthLabels.find((m) => m.colIndex === colIdx);
                return (
                  <span
                    key={colIdx}
                    className={`${compact ? "w-[14px]" : "w-[15px]"} shrink-0 overflow-visible whitespace-nowrap`}
                  >
                    {match ? match.label : ""}
                  </span>
                );
              })}
            </div>

            <div className="flex gap-1.5">
              <div className="flex w-5 shrink-0 flex-col justify-between py-0.5 font-mono text-[8px] font-bold uppercase text-neutral-500">
                <span>S</span>
                <span>T</span>
                <span>T</span>
                <span>S</span>
              </div>

              <div className="flex gap-[3px]">
                {weeks.map((week, colIdx) => {
                  const revealed = colIdx < visibleWeekLimit;
                  return (
                    <div key={colIdx} className="flex flex-col gap-[3px]">
                      {week.map((day, rowIdx) => {
                        if (!day) {
                          return (
                            <span
                              key={`empty-${rowIdx}`}
                              className={compact ? "h-[11px] w-[11px]" : "h-[12px] w-[12px]"}
                            />
                          );
                        }
                        const isSelected = selected?.date === day.date;
                        const activeColor = revealed ? LEVEL_COLORS[day.level] : "#141824";
                        return (
                          <button
                            key={day.date}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelected(day);
                            }}
                            onMouseEnter={() => setSelected(day)}
                            aria-label={`${formatShortDate(day.date)}: ${day.count}`}
                            className={`${
                              compact ? "h-[11px] w-[11px]" : "h-[12px] w-[12px]"
                            } rounded-[3px] border border-black/80 transition-all duration-150 hover:z-10 hover:scale-150 ${
                              isSelected ? "scale-125 ring-2 ring-white" : ""
                            }`}
                            style={{
                              backgroundColor: activeColor,
                              transform: isSelected ? "scale(1.25)" : revealed ? "scale(1)" : "scale(0.8)",
                            }}
                          />
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Live selected day bar + weekday consistency mini bars */}
        <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_.8fr]">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-neutral-700 bg-neutral-900/90 px-3.5 py-2 font-mono text-xs">
            <span className="font-bold text-cream">
              {selected ? formatShortDate(selected.date) : "—"}
            </span>
            {selected ? (
              <div className="flex items-center gap-2">
                <span className="font-bold text-yellowPop tabular-nums">
                  {selected.count}
                </span>
                <span
                  className="rounded border border-ink px-2 py-0.5 text-[9px] font-bold uppercase"
                  style={{
                    backgroundColor: LEVEL_COLORS[selected.level],
                    color: selected.level === 0 || selected.level === 4 ? "#FFFFFF" : "#0D0D0D",
                  }}
                >
                  {LEVEL_LABELS[selected.level]}
                </span>
              </div>
            ) : null}
          </div>

          {/* 7-day animated consistency bars */}
          <div className="flex items-end justify-between gap-1.5 rounded-xl border-2 border-neutral-700 bg-neutral-900/90 px-3 py-2">
            {weekdayTotals.map((val, idx) => {
              const pct = Math.max(12, Math.round((val / maxWeekday) * 100));
              const isPeak = val === maxWeekday && val > 0;
              return (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-7 w-full items-end overflow-hidden rounded-[3px] bg-black/50">
                    <span
                      className="block w-full transition-all duration-500"
                      style={{
                        height: `${pct}%`,
                        backgroundColor: isPeak ? "#FF4D8D" : "#C6FF00",
                      }}
                    />
                  </div>
                  <span className={`font-mono text-[8px] font-bold ${isPeak ? "text-pinkPop" : "text-neutral-400"}`}>
                    {DAY_NAMES[idx]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatPill({
  icon,
  label,
  value,
  bg,
  light = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  bg: string;
  light?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border-2 border-ink px-3 py-2 shadow-brut-sm ${
        light ? "text-white" : "text-ink"
      }`}
      style={{ backgroundColor: bg }}
    >
      <p className="flex items-center gap-1 font-mono text-[9px] font-bold uppercase opacity-80">
        {icon}
        {label}
      </p>
      <p className="mt-0.5 font-display text-xl font-extrabold leading-none tabular-nums">
        {value}
      </p>
    </div>
  );
}
