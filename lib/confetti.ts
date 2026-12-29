export function launchBrutalConfetti(originEl?: HTMLElement | null) {
  if (typeof window === "undefined") return;
  const colors = ["#C6FF00", "#FFE500", "#FF4D8D", "#3B5BFF", "#00E5C3", "#FF7A1A"];
  const rect = originEl?.getBoundingClientRect();
  const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const originY = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.42;

  const container = document.createElement("div");
  container.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;";
  document.body.appendChild(container);

  const pieces = 38;
  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement("span");
    const size = 8 + Math.random() * 9;
    const angle = (Math.PI * 2 * i) / pieces + (Math.random() - 0.5) * 0.35;
    const velocity = 140 + Math.random() * 260;
    const dx = Math.cos(angle) * velocity;
    const dy = Math.sin(angle) * velocity - 90;
    const rot = (Math.random() - 0.5) * 720;

    piece.style.cssText = `
      position:fixed;
      left:${originX}px;
      top:${originY}px;
      width:${size}px;
      height:${Math.random() > 0.45 ? size : size * 0.5}px;
      background:${colors[i % colors.length]};
      border:2px solid #0d0d0d;
      transform:translate(-50%,-50%) rotate(0deg);
      transition:transform 950ms cubic-bezier(.18,.89,.32,1.15), opacity 950ms ease-out;
      opacity:1;
    `;
    container.appendChild(piece);

    requestAnimationFrame(() => {
      piece.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 220}px)) rotate(${rot}deg)`;
      piece.style.opacity = "0";
    });
  }

  window.setTimeout(() => container.remove(), 1050);
}
