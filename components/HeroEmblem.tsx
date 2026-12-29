import type { AvengerId } from "@/lib/wrapped/avengers";

export function HeroEmblem({
  id,
  size = 56,
  className = "",
}: {
  id: AvengerId;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className,
    "aria-hidden": true as const,
  };

  switch (id) {
    case "iron-man":
      // Arc Reactor triangular core
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="32,16 48,44 16,44" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="32,24 41,40 23,40" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case "thor":
      // Lightning bolt
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M36 11L19 35H31L27 53L46 28H33L36 11Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case "doctor-strange":
      // Mystic portal & eye
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M12 32C18 20 46 20 52 32C46 44 18 44 12 32Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="7" fill="#7C3AED" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "black-panther":
      // Triple claw slashes
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M19 16L25 48M32 13L32 51M45 16L39 48" stroke="#0D0D0D" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case "captain-america":
      // Concentric shield with star
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#E63946" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="19" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="12" fill="#1D4ED8" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M32 23L34.4 29H41L35.7 32.8L37.8 39L32 35.2L26.2 39L28.3 32.8L23 29H29.6L32 23Z" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "hulk":
      // Impact fist / smash burst
      return (
        <svg {...common}>
          <polygon points="32,4 40,18 56,12 48,28 60,38 44,44 46,59 32,49 18,59 20,44 4,38 16,28 8,12 24,18" fill="#7C3AED" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="23" y="23" width="18" height="18" rx="4" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="3.5" />
        </svg>
      );
    case "black-widow":
      // Iconic hourglass mark
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="20,16 44,16 32,32" fill="#FF4D8D" stroke="#FFFDF5" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="20,48 44,48 32,32" fill="#FF4D8D" stroke="#FFFDF5" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case "spider-man":
    default:
      // Geometric web diamond
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#E63946" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 6V58M6 32H58M14 14L50 50M50 14L14 50" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="10" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="3.5" fill="#0D0D0D" />
        </svg>
      );
  }
}
