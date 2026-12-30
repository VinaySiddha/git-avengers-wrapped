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
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="32,15 49,44 15,44" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="32,24 41,40 23,40" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case "captain-america":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#E63946" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="19" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="12" fill="#1D4ED8" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M32 23L34.4 29H41L35.7 32.8L37.8 39L32 35.2L26.2 39L28.3 32.8L23 29H29.6L32 23Z" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "thor":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M36 11L19 35H31L27 53L46 28H33L36 11Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case "hulk":
      return (
        <svg {...common}>
          <polygon points="32,4 40,18 56,12 48,28 60,38 44,44 46,59 32,49 18,59 20,44 4,38 16,28 8,12 24,18" fill="#7C3AED" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="23" y="23" width="18" height="18" rx="4" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="3.5" />
        </svg>
      );
    case "black-widow":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="20,16 44,16 32,32" fill="#FF4D8D" stroke="#FFFDF5" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="20,48 44,48 32,32" fill="#FF4D8D" stroke="#FFFDF5" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case "hawkeye":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="16" fill="#6D28D9" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="7" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M12 12L32 32M32 32L52 12" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "doctor-strange":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M12 32C18 20 46 20 52 32C46 44 18 44 12 32Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="7" fill="#7C3AED" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "black-panther":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M19 16L25 48M32 13L32 51M45 16L39 48" stroke="#0D0D0D" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case "scarlet-witch":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#FF99C8" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M14 42L22 18L32 30L42 18L50 42L32 35L14 42Z" fill="#BE123C" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case "vision":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#0F766E" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="32,12 46,32 32,52 18,32" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="6" fill="#FF4D8D" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "ant-man":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="14" fill="#DC2626" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "wasp":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M12 24L32 34L14 42Z" fill="#FACC15" stroke="#0D0D0D" strokeWidth="2" />
          <path d="M52 24L32 34L50 42Z" fill="#FACC15" stroke="#0D0D0D" strokeWidth="2" />
          <polygon points="32,14 38,32 32,50 26,32" fill="#FFE500" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "captain-marvel":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#1D4ED8" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 10L37 25H53L40 34L45 49L32 40L19 49L24 34L11 25H27L32 10Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case "falcon":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M10 38L26 18L32 30L38 18L54 38L32 34L10 38Z" fill="#2563EB" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case "winter-soldier":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#334155" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="18" fill="#CBD5E1" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M32 18L35.5 27H45L37 32.5L40 42L32 36L24 42L27 32.5L19 27H28.5L32 18Z" fill="#FF4D8D" stroke="#0D0D0D" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case "war-machine":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <rect x="16" y="18" width="32" height="28" rx="6" fill="#475569" stroke="#0D0D0D" strokeWidth="4" />
          <rect x="22" y="27" width="20" height="10" rx="2" fill="#E63946" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "star-lord":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#EA580C" stroke="#0D0D0D" strokeWidth="4" />
          <rect x="15" y="22" width="34" height="20" rx="5" fill="#0D0D0D" stroke="#FFE500" strokeWidth="3" />
          <circle cx="24" cy="32" r="5" fill="#FFE500" />
          <circle cx="40" cy="32" r="5" fill="#FFE500" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#0891B2" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="32,12 46,42 32,36 18,42" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="27" y="42" width="10" height="9" rx="2" fill="#FF4D8D" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "groot":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#15803D" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 48V24M32 32L20 22M32 28L44 19" stroke="#C6FF00" strokeWidth="5" strokeLinecap="round" />
          <circle cx="20" cy="21" r="5" fill="#FFE500" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="44" cy="18" r="5" fill="#FFE500" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="17" r="5" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "spider-man":
    default:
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
