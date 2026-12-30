"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ExternalLink, GitFork, Star } from "lucide-react";
import { ContributionCalendar } from "./ContributionCalendar";
import type { WrappedData } from "@/lib/wrapped/types";

export function BentoAnalytics({ data }: { data: WrappedData }) {
  return (
    <div className="space-y-6">
      {/* Real 365-day Day-to-Day Contributions Calendar */}
      <section className="brut-card rounded-2xl bg-ink p-5 text-cream sm:p-6">
        <h3 className="mb-4 font-display text-2xl font-extrabold uppercase text-cream sm:text-3xl">
          Contributions
        </h3>
        <ContributionCalendar contributions={data.contributions} />
      </section>

      {/* Coding Evolution 4-Chapter Timeline */}
      <section className="brut-card rounded-2xl bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-extrabold uppercase text-ink">
            {data.year} Evolution
          </h3>
          <span className="rounded-md border-2 border-ink bg-limePop px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-ink">
            {data.story.evolution.arcLabel}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.story.evolution.quarters.map((q) => (
            <div key={q.quarter} className="gloss-sheen rounded-xl border-[3px] border-ink bg-cream p-4 shadow-brut-sm">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                <span className="rounded border-2 border-ink px-1.5 py-0.5" style={{ backgroundColor: q.color }}>
                  {q.quarter}
                </span>
                <span className="text-neutral-600">{q.months}</span>
              </div>
              <p className="mt-2 font-display text-base font-extrabold uppercase text-ink">{q.chapterTitle}</p>
              <div className="mt-2 h-3 overflow-hidden rounded-[4px] border-2 border-ink bg-white">
                <div
                  className="candy-bar h-full origin-left animate-bar-grow-x animate-stripe-move"
                  style={{ width: `${q.pct}%`, backgroundColor: q.color }}
                />
              </div>
              <p className="mt-2 font-mono text-[10px] font-bold text-neutral-700">{q.line}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 rounded-xl border-2 border-ink bg-ink px-4 py-3 font-mono text-xs font-bold text-limePop">
          {data.story.evolution.summary}
        </p>
      </section>

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={data.stats.primaryLabel} value={data.stats.primaryValue.toLocaleString()} bg="#FFE500" />
        <KpiCard label={data.stats.secondaryLabel} value={data.stats.secondaryValue.toLocaleString()} bg="#C6FF00" />
        <KpiCard label={data.stats.tertiaryLabel} value={data.stats.tertiaryValue.toLocaleString()} bg="#00E5C3" />
        <KpiCard label={data.stats.quaternaryLabel} value={data.stats.quaternaryValue} bg="#FF4D8D" light />
      </div>

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-[1.45fr_.85fr]">
        <div className="brut-card rounded-2xl bg-white p-6">
          <span className="rounded border-2 border-ink bg-yellowPop px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
            MONTHLY PULSE
          </span>
          <h3 className="mt-2 font-display text-xl font-extrabold uppercase text-ink">
            {data.rhythm.chartKey === "commits"
              ? "Monthly Contributions"
              : "Public Repo Push Pulse"}
          </h3>
          <p className="mt-1 text-xs text-neutral-600">{data.rhythm.note}</p>

          <div className="mt-5 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.rhythm.monthly}>
                <CartesianGrid stroke="#0D0D0D" strokeDasharray="3 3" strokeOpacity={0.18} vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#0D0D0D"
                  fontSize={11}
                  fontWeight={700}
                  tickLine={false}
                  axisLine={{ stroke: "#0D0D0D", strokeWidth: 2 }}
                />
                <YAxis
                  stroke="#0D0D0D"
                  fontSize={11}
                  fontWeight={700}
                  tickLine={false}
                  axisLine={{ stroke: "#0D0D0D", strokeWidth: 2 }}
                  allowDecimals={false}
                  width={36}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0D0D0D",
                    border: "2px solid #0D0D0D",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#C6FF00",
                    fontFamily: "var(--font-jetbrains-mono)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={data.rhythm.chartKey}
                  stroke="#0D0D0D"
                  strokeWidth={3}
                  fill="#C6FF00"
                  fillOpacity={0.8}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="brut-card rounded-2xl bg-white p-6">
          <span className="rounded border-2 border-ink bg-pinkPop px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
            STACK DNA
          </span>
          <h3 className="mt-2 font-display text-xl font-extrabold uppercase text-ink">
            Language Mix
          </h3>

          {data.languages.length > 0 ? (
            <div className="mt-3">
              <div className="mx-auto h-40 w-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.languages}
                      dataKey="percentage"
                      nameKey="name"
                      innerRadius={42}
                      outerRadius={68}
                      paddingAngle={2}
                      stroke="#0D0D0D"
                      strokeWidth={2.5}
                    >
                      {data.languages.map((lang) => (
                        <Cell key={lang.name} fill={lang.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "#0D0D0D",
                        border: "2px solid #0D0D0D",
                        color: "#FFE500",
                        fontSize: "11px",
                        fontFamily: "var(--font-jetbrains-mono)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 space-y-2">
                {data.languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between font-mono text-xs font-bold">
                    <span className="flex items-center gap-2 text-ink">
                      <span
                        className="h-3 w-3 rounded-sm border-2 border-ink"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name}
                    </span>
                    <span className="tabular-nums text-neutral-700">
                      {lang.percentage}% ({lang.count})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-xl border-2 border-dashed border-ink bg-cream p-6 text-center font-mono text-xs font-bold">
              No public language data yet.
            </div>
          )}
        </div>
      </div>

      {/* Top Repos */}
      <div className="brut-card rounded-2xl bg-white p-6">
        <h3 className="font-display text-xl font-extrabold uppercase text-ink">
          Top Public Repos
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {data.topRepos.length > 0 ? (
            data.topRepos.map((repo, idx) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="brut-btn flex flex-col justify-between rounded-xl bg-cream p-4 text-ink"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="rounded border-2 border-ink px-1.5 py-0.5 font-mono text-[10px] font-bold"
                      style={{ backgroundColor: idx === 0 ? "#FFE500" : idx === 1 ? "#C6FF00" : "#00E5C3" }}
                    >
                      #{idx + 1}
                    </span>
                    <ExternalLink size={13} strokeWidth={2.5} />
                  </div>
                  <p className="mt-2 truncate font-display text-base font-extrabold">{repo.name}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-700">
                    {repo.description || "Public GitHub repository."}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold">
                  {repo.language ? (
                    <span className="rounded border border-ink bg-white px-1.5 py-0.5">{repo.language}</span>
                  ) : null}
                  <span className="inline-flex items-center gap-1">
                    <Star size={11} className="fill-yellowPop text-ink" /> {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork size={11} /> {repo.forks}
                  </span>
                </div>
              </a>
            ))
          ) : (
            <div className="col-span-full rounded-xl border-2 border-dashed border-ink bg-cream p-6 text-center font-mono text-xs font-bold">
              No public repositories found yet.
            </div>
          )}
        </div>
      </div>

      {/* Stickers */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {data.stickers.map((s, idx) => (
          <div
            key={s.title}
            className={`brut-card rounded-xl p-4 transition hover:rotate-0 ${idx % 2 === 0 ? "-rotate-1" : "rotate-1"}`}
            style={{ backgroundColor: s.color }}
          >
            <p className="font-display text-sm font-extrabold uppercase text-ink">
              {s.emoji} {s.title}
            </p>
            <p className="mt-1 font-mono text-[11px] font-bold text-ink/80">{s.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  bg,
  light = false,
}: {
  label: string;
  value: string;
  bg: string;
  light?: boolean;
}) {
  return (
    <div
      className={`brut-card rounded-2xl p-5 ${light ? "text-white" : "text-ink"}`}
      style={{ backgroundColor: bg }}
    >
      <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-85">{label}</p>
      <p className="mt-2 truncate font-display text-4xl font-extrabold tabular-nums">{value}</p>
    </div>
  );
}
