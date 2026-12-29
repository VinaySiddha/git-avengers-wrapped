"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  color: string;
  shape: "rect" | "circle" | "tri" | "cross";
}

export function MotionBackdrop({
  scene = "home",
  accentColors = ["#C6FF00", "#FFE500", "#FF4D8D", "#3B5BFF", "#00E5C3"],
  dark = false,
  className = "",
}: {
  scene?: "home" | "warp" | "story";
  accentColors?: string[];
  dark?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Floating Neo-Brutalist kinetic geometry particles
    const count = scene === "home" ? 26 : scene === "story" ? 20 : 64;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (scene === "home" ? 0.55 : 0.85),
      vy: (Math.random() - 0.5) * (scene === "home" ? 0.55 : 0.85),
      size: scene === "home" ? 14 + Math.random() * 24 : 10 + Math.random() * 26,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      color: accentColors[i % accentColors.length],
      shape: (["rect", "circle", "tri", "cross"] as const)[i % 4],
    }));

    // Warp streaks for assembling reveal video
    const streaks = Array.from({ length: 55 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 55 + Math.random() * 0.1,
      radius: 20 + Math.random() * 480,
      speed: 7 + Math.random() * 14,
      len: 28 + Math.random() * 75,
      color: accentColors[i % accentColors.length],
    }));

    let tick = 0;

    const drawShape = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.22)" : "#0D0D0D";
      ctx.lineWidth = scene === "home" ? 2.5 : 2;
      ctx.globalAlpha = scene === "home" ? 0.42 : 0.18;

      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (p.shape === "tri") {
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.55);
        ctx.lineTo(p.size * 0.52, p.size * 0.45);
        ctx.lineTo(-p.size * 0.52, p.size * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        const w = p.size * 0.3;
        ctx.fillRect(-p.size / 2, -w / 2, p.size, w);
        ctx.fillRect(-w / 2, -p.size / 2, w, p.size);
        ctx.strokeRect(-p.size / 2, -w / 2, p.size, w);
      }
      ctx.restore();
    };

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      if (scene === "warp") {
        // High-energy warp-speed video reveal background
        const cx = width / 2;
        const cy = height / 2;
        const maxR = Math.hypot(cx, cy);

        // Pulsing shockwave rings
        for (let rIdx = 0; rIdx < 3; rIdx++) {
          const ringR = ((tick * 6 + rIdx * 180) % (maxR * 0.85)) + 30;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = accentColors[rIdx % accentColors.length];
          ctx.globalAlpha = Math.max(0, 0.35 - ringR / (maxR * 1.4));
          ctx.lineWidth = 4;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        for (const st of streaks) {
          st.radius += st.speed;
          if (st.radius > maxR) st.radius = 20;
          const x1 = cx + Math.cos(st.angle) * st.radius;
          const y1 = cy + Math.sin(st.angle) * st.radius;
          const x2 = cx + Math.cos(st.angle) * (st.radius + st.len);
          const y2 = cy + Math.sin(st.angle) * (st.len + st.radius);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = st.color;
          ctx.lineWidth = 3.5;
          ctx.lineCap = "round";
          ctx.globalAlpha = 0.65;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else {
        // Connecting animated Git branch curves between nearby particles
        ctx.save();
        ctx.lineWidth = 2;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < 175) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = dark
                ? `rgba(255,255,255,${(1 - dist / 175) * 0.12})`
                : `rgba(13,13,13,${(1 - dist / 175) * 0.12})`;
              ctx.stroke();
            }
          }
        }
        ctx.restore();

        // Moving particles
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.x < -40) p.x = width + 40;
          if (p.x > width + 40) p.x = -40;
          if (p.y < -40) p.y = height + 40;
          if (p.y > height + 40) p.y = -40;
          drawShape(p);
        }

        // Subtle sweeping kinetic rings in story mode
        if (scene === "story") {
          const cx = width / 2;
          const cy = height / 2;
          const r = 140 + Math.sin(tick * 0.03) * 35;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, r, tick * 0.01, tick * 0.01 + Math.PI * 1.35);
          ctx.strokeStyle = dark ? "rgba(198,255,0,0.16)" : "rgba(13,13,13,0.09)";
          ctx.lineWidth = 8;
          ctx.lineCap = "round";
          ctx.stroke();
          ctx.restore();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [scene, dark, accentColors]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
