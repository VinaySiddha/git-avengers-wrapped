import type { WrappedData } from "./types";

export type ExportFormat = "instagram" | "linkedin" | "square";

async function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = window.setTimeout(() => resolve(null), 4000);
    img.onload = () => {
      window.clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let currY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + " ";
    if (ctx.measureText(test).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + " ";
      currY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line.trim(), x, currY);
}

export async function renderShareCardBlob(
  data: WrappedData,
  format: ExportFormat,
  palette: { bg: string; accent: string; ink: string }
): Promise<Blob | null> {
  const dims: Record<ExportFormat, { w: number; h: number }> = {
    instagram: { w: 1080, h: 1920 },
    linkedin: { w: 1200, h: 630 },
    square: { w: 1080, h: 1080 },
  };
  const { w, h } = dims[format];
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const { hero, matchPercent } = data.avenger;
  const avatarImg = data.avatarUrl ? await loadImage(data.avatarUrl) : null;

  // Base background + dot texture
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = palette.ink === "#FFFFFF" || palette.ink === "#FFFDF5"
    ? "rgba(255,255,255,0.10)"
    : "rgba(13,13,13,0.10)";
  for (let dx = 32; dx < w; dx += 48) {
    for (let dy = 32; dy < h; dy += 48) {
      ctx.beginPath();
      ctx.arc(dx, dy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Brutalist outer frame
  const pad = format === "linkedin" ? 30 : 48;
  ctx.fillStyle = "#0D0D0D";
  drawRoundedRect(ctx, pad + 14, pad + 14, w - pad * 2, h - pad * 2, 34);
  ctx.fill();

  ctx.fillStyle = "#FFFDF5";
  drawRoundedRect(ctx, pad, pad, w - pad * 2, h - pad * 2, 34);
  ctx.fill();
  ctx.lineWidth = format === "linkedin" ? 8 : 11;
  ctx.strokeStyle = "#0D0D0D";
  ctx.stroke();

  const heatPalette = ["#ECEAE0", "#C6FF00", "#00E5C3", "#FFE500", "#FF4D8D"];

  if (format === "linkedin") {
    // Wide 1200x630 LinkedIn Executive Neo-Brutalist Card
    // Left Hero Banner Strip
    ctx.fillStyle = hero.bg;
    drawRoundedRect(ctx, pad + 24, pad + 24, 380, h - pad * 2 - 48, 24);
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#0D0D0D";
    ctx.stroke();

    // Avatar inside left strip
    const ax = pad + 214;
    const ay = pad + 195;
    const ar = 96;
    ctx.save();
    ctx.beginPath();
    ctx.arc(ax, ay, ar, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 9;
    ctx.strokeStyle = "#0D0D0D";
    ctx.stroke();
    ctx.clip();
    if (avatarImg) {
      ctx.drawImage(avatarImg, ax - ar, ay - ar, ar * 2, ar * 2);
    } else {
      ctx.fillStyle = "#0D0D0D";
      ctx.font = "bold 72px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(data.displayName.slice(0, 2).toUpperCase(), ax, ay + 24);
    }
    ctx.restore();

    // Hero badge below avatar
    ctx.fillStyle = hero.accent;
    drawRoundedRect(ctx, pad + 56, pad + 325, 316, 56, 12);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#0D0D0D";
    ctx.stroke();
    ctx.fillStyle = hero.badgeText;
    ctx.font = "bold 24px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`${hero.name} · ${matchPercent}%`, pad + 214, pad + 362);

    ctx.fillStyle = hero.text;
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(`@${data.username}`, pad + 214, pad + 425);
    ctx.font = "bold 19px monospace";
    ctx.fillText(`${data.power.label}`, pad + 214, pad + 465);
    ctx.textAlign = "left";

    // Right side: Headline + 4 KPI blocks + mini contribution bar
    const rx = pad + 445;
    ctx.fillStyle = "#0D0D0D";
    ctx.fillRect(rx, pad + 38, 300, 44);
    ctx.fillStyle = "#C6FF00";
    ctx.font = "bold 20px monospace";
    ctx.fillText(`GIT AVENGERS ${data.year}`, rx + 18, pad + 67);

    ctx.fillStyle = "#0D0D0D";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText(data.displayName, rx, pad + 145);

    ctx.font = "bold 22px sans-serif";
    ctx.fillStyle = "#374151";
    wrapText(ctx, `“${hero.tagline}”`, rx, pad + 190, 640, 30);

    // 4 Stat boxes
    const kpis = [
      [data.stats.primaryLabel.toUpperCase(), data.stats.primaryValue.toLocaleString(), "#FFE500"],
      [data.stats.secondaryLabel.toUpperCase(), data.stats.secondaryValue.toLocaleString(), "#C6FF00"],
      [data.stats.tertiaryLabel.toUpperCase(), data.stats.tertiaryValue.toLocaleString(), "#00E5C3"],
      ["TOP STACK", data.stats.quaternaryValue, "#FF4D8D"],
    ];
    kpis.forEach(([label, val, col], idx) => {
      const bx = rx + (idx % 2) * 335;
      const by = pad + 255 + Math.floor(idx / 2) * 112;
      ctx.fillStyle = col;
      drawRoundedRect(ctx, bx, by, 315, 96, 16);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#0D0D0D";
      ctx.stroke();
      ctx.fillStyle = idx === 3 ? "#FFFFFF" : "#0D0D0D";
      ctx.font = "bold 16px monospace";
      ctx.fillText(label, bx + 20, by + 32);
      ctx.font = "bold 36px sans-serif";
      ctx.fillText(val, bx + 20, by + 74);
    });

    // Mini day-to-day heatmap strip at bottom right
    const strip = data.heatmap.slice(-28);
    strip.forEach((lvl, i) => {
      ctx.fillStyle = heatPalette[lvl] ?? heatPalette[0];
      ctx.fillRect(rx + i * 23, pad + 494, 18, 18);
      ctx.strokeStyle = "#0D0D0D";
      ctx.lineWidth = 2;
      ctx.strokeRect(rx + i * 23, pad + 494, 18, 18);
    });
  } else {
    // Vertical Instagram Story (1080x1920) OR Square (1080x1080)
    const isStory = format === "instagram";
    const cx = w / 2;
    let y = isStory ? 190 : 120;

    // Header pill
    ctx.fillStyle = "#0D0D0D";
    drawRoundedRect(ctx, cx - 220, y, 440, 62, 16);
    ctx.fill();
    ctx.fillStyle = "#C6FF00";
    ctx.font = "bold 26px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`GIT AVENGERS · ${data.year}`, cx, y + 40);

    // Avatar portrait
    y += isStory ? 210 : 165;
    const ar = isStory ? 132 : 96;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, y, ar, 0, Math.PI * 2);
    ctx.fillStyle = hero.bg;
    ctx.fill();
    ctx.lineWidth = 11;
    ctx.strokeStyle = "#0D0D0D";
    ctx.stroke();
    ctx.clip();
    if (avatarImg) {
      ctx.drawImage(avatarImg, cx - ar, y - ar, ar * 2, ar * 2);
    } else {
      ctx.fillStyle = hero.text;
      ctx.font = `bold ${isStory ? 92 : 68}px sans-serif`;
      ctx.fillText(data.displayName.slice(0, 2).toUpperCase(), cx, y + 30);
    }
    ctx.restore();

    // Name & handle
    y += ar + (isStory ? 84 : 62);
    ctx.fillStyle = "#0D0D0D";
    ctx.font = `bold ${isStory ? 66 : 52}px sans-serif`;
    ctx.fillText(data.displayName, cx, y);
    y += 44;
    ctx.font = "bold 28px monospace";
    ctx.fillStyle = "#3B5BFF";
    ctx.fillText(`@${data.username}`, cx, y);

    // Matched hero banner
    y += 42;
    ctx.fillStyle = hero.bg;
    drawRoundedRect(ctx, 130, y, w - 260, isStory ? 128 : 94, 20);
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#0D0D0D";
    ctx.stroke();

    ctx.fillStyle = hero.text;
    ctx.font = `bold ${isStory ? 56 : 44}px sans-serif`;
    ctx.fillText(`${hero.name} (${matchPercent}%)`, cx, y + (isStory ? 66 : 56));
    if (isStory) {
      ctx.font = "bold 24px monospace";
      ctx.fillText(`${hero.codename} · ${hero.superpower}`, cx, y + 106);
    }

    // 4 KPI Cards
    y += isStory ? 178 : 130;
    ctx.textAlign = "left";
    const statsList = [
      [data.stats.primaryLabel.toUpperCase(), data.stats.primaryValue.toLocaleString(), "#FFE500"],
      [data.stats.secondaryLabel.toUpperCase(), data.stats.secondaryValue.toLocaleString(), "#C6FF00"],
      [data.stats.tertiaryLabel.toUpperCase(), data.stats.tertiaryValue.toLocaleString(), "#00E5C3"],
      ["TOP STACK", data.stats.quaternaryValue, "#FF4D8D"],
    ];
    statsList.forEach(([label, val, col], idx) => {
      const boxW = 395;
      const boxH = isStory ? 168 : 118;
      const bx = 130 + (idx % 2) * (boxW + 30);
      const by = y + Math.floor(idx / 2) * (boxH + 26);
      ctx.fillStyle = col;
      drawRoundedRect(ctx, bx, by, boxW, boxH, 20);
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.strokeStyle = "#0D0D0D";
      ctx.stroke();
      ctx.fillStyle = idx === 3 ? "#FFFFFF" : "#0D0D0D";
      ctx.font = "bold 22px monospace";
      ctx.fillText(label, bx + 28, by + (isStory ? 52 : 40));
      ctx.font = `bold ${isStory ? 58 : 42}px sans-serif`;
      ctx.fillText(val, bx + 28, by + (isStory ? 124 : 90));
    });

    if (isStory) {
      // Day-to-day heatmap grid on Instagram Story!
      y += 405;
      ctx.fillStyle = "#0D0D0D";
      drawRoundedRect(ctx, 130, y, w - 260, 290, 24);
      ctx.fill();
      ctx.fillStyle = "#C6FF00";
      ctx.font = "bold 22px monospace";
      ctx.fillText("DAY-TO-DAY CONTRIBUTIONS", 168, y + 50);

      const cells = data.heatmap.slice(-60);
      const cols = 12;
      const cellSize = 48;
      const gap = 12;
      cells.forEach((lvl, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        ctx.fillStyle = heatPalette[lvl] ?? heatPalette[0];
        ctx.fillRect(172 + c * (cellSize + gap), y + 76 + r * (cellSize * 0.62 + 8), cellSize, cellSize * 0.62);
      });

      // Roast/Hype Quote footer
      y += 335;
      ctx.fillStyle = "#FFE500";
      drawRoundedRect(ctx, 130, y, w - 260, 210, 22);
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.strokeStyle = "#0D0D0D";
      ctx.stroke();
      ctx.fillStyle = "#0D0D0D";
      ctx.font = "bold 30px sans-serif";
      wrapText(ctx, `“${data.hypeLines[0] ?? hero.tagline}”`, 166, y + 66, w - 332, 42);
    }

    // Bottom handle stamp
    ctx.fillStyle = "#0D0D0D";
    ctx.textAlign = "center";
    ctx.font = "bold 24px monospace";
    ctx.fillText(`POWER SCORE: ${data.power.score.toLocaleString()} XP · ${data.power.label}`, cx, h - (isStory ? 115 : 85));
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

export function buildLinkedInCaption(data: WrappedData, shareUrl: string): string {
  return [
    `Just unwrapped my ${data.year} GitHub stats with Git Avengers!`,
    ``,
    `🦸 Matched Hero: ${data.avenger.hero.name} (${data.avenger.matchPercent}% match)`,
    `📊 ${data.stats.primaryLabel}: ${data.stats.primaryValue.toLocaleString()}`,
    `🔥 ${data.stats.secondaryLabel}: ${data.stats.secondaryValue.toLocaleString()} | ${data.stats.tertiaryLabel}: ${data.stats.tertiaryValue.toLocaleString()}`,
    `⚡ Top Stack: ${data.stats.quaternaryValue} · Power Score: ${data.power.score.toLocaleString()} XP`,
    ``,
    `Find which Avenger matches your GitHub (no login required): ${shareUrl}`,
    `#GitHub #Developers #Coding #OpenSource #GitWrapped`,
  ].join("\n");
}

export function buildInstagramCaption(data: WrappedData): string {
  return `My ${data.year} GitHub Avenger: ${data.avenger.hero.name} (${data.avenger.matchPercent}% match)! ⚡ ${data.stats.primaryLabel}: ${data.stats.primaryValue.toLocaleString()} | Stack: ${data.stats.quaternaryValue} | ${data.power.score.toLocaleString()} XP 🦸 #GitWrapped #Developers #Coding #GitHub`;
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
