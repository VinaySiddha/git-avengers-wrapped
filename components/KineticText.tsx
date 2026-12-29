"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * Falling word or character entrance with crisp spring settle.
 */
export function FallingText({
  text,
  by = "word",
  delay = 0,
  step = 55,
  className = "",
  itemClassName = "",
}: {
  text: string;
  by?: "word" | "char";
  delay?: number;
  step?: number;
  className?: string;
  itemClassName?: string;
}) {
  const units = useMemo(() => {
    if (by === "char") return Array.from(text);
    return text.split(" ");
  }, [text, by]);

  return (
    <span className={`inline-flex flex-wrap ${by === "char" ? "gap-0" : "gap-x-[0.26em]"} ${className}`} aria-label={text}>
      {units.map((unit, idx) => (
        <span
          key={`${unit}-${idx}`}
          aria-hidden="true"
          className={`inline-block animate-text-fall ${itemClassName}`}
          style={{
            animationDelay: `${delay + idx * step}ms`,
            whiteSpace: unit === " " ? "pre" : undefined,
          }}
        >
          {unit === " " ? "\u00A0" : unit}
        </span>
      ))}
    </span>
  );
}

/**
 * Live character-by-character typewriter effect with blinking block cursor.
 */
export function TypewriterText({
  text,
  speed = 26,
  delay = 140,
  showCursor = true,
  className = "",
}: {
  text: string;
  speed?: number;
  delay?: number;
  showCursor?: boolean;
  className?: string;
}) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    let idx = 0;
    let intervalId: number | undefined;

    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        idx += 1;
        setVisibleCount(idx);
        if (idx >= text.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  const done = visibleCount >= text.length;

  return (
    <span className={className}>
      {text.slice(0, visibleCount)}
      {showCursor ? (
        <span
          aria-hidden="true"
          className={`ml-0.5 inline-block h-[0.95em] w-[0.42em] translate-y-[0.12em] bg-current ${
            done ? "animate-cursor-blink" : "opacity-90"
          }`}
        />
      ) : null}
    </span>
  );
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

/**
 * Crisp arcade/terminal decode scramble settling into final text.
 */
export function ScrambleText({
  text,
  duration = 520,
  className = "",
}: {
  text: string;
  duration?: number;
  className?: string;
}) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const lockedCount = Math.floor(progress * text.length);

      const next = Array.from(text)
        .map((ch, i) => {
          if (ch === " " || ch === "·" || ch === "@" || ch === "%" || ch === "-") {
            return ch;
          }
          if (i < lockedCount) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      setOutput(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setOutput(text);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [text, duration]);

  return <span className={className}>{output}</span>;
}

/**
 * Smooth ease-out kinetic counter for big stats and XP numbers.
 */
export function CountUpNumber({
  value,
  duration = 750,
  suffix = "",
  className = "",
}: {
  value: number;
  duration?: number;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
      else setDisplay(value);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  return (
    <span className={`tabular-nums ${className}`}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
