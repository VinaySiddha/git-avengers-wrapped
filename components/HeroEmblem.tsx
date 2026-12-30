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
  const c = {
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
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="32,15 49,44 15,44" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="32,24 41,40 23,40" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case "captain-america":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#E63946" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="19" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="12" fill="#1D4ED8" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M32 23L34.4 29H41L35.7 32.8L37.8 39L32 35.2L26.2 39L28.3 32.8L23 29H29.6L32 23Z" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "thor":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M36 11L19 35H31L27 53L46 28H33L36 11Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case "hulk":
      return (
        <svg {...c}>
          <polygon points="32,4 40,18 56,12 48,28 60,38 44,44 46,59 32,49 18,59 20,44 4,38 16,28 8,12 24,18" fill="#7C3AED" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="23" y="23" width="18" height="18" rx="4" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="3.5" />
        </svg>
      );
    case "black-widow":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="20,16 44,16 32,32" fill="#FF4D8D" stroke="#FFFDF5" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="20,48 44,48 32,32" fill="#FF4D8D" stroke="#FFFDF5" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case "hawkeye":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="16" fill="#6D28D9" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="7" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M12 12L32 32M32 32L52 12" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "doctor-strange":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M12 32C18 20 46 20 52 32C46 44 18 44 12 32Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="7" fill="#7C3AED" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "black-panther":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M19 16L25 48M32 13L32 51M45 16L39 48" stroke="#0D0D0D" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case "scarlet-witch":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#FF99C8" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M14 42L22 18L32 30L42 18L50 42L32 35L14 42Z" fill="#BE123C" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case "vision":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#0F766E" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="32,12 46,32 32,52 18,32" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="6" fill="#FF4D8D" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "ant-man":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="14" fill="#DC2626" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "wasp":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M12 24L32 34L14 42Z" fill="#FACC15" />
          <path d="M52 24L32 34L50 42Z" fill="#FACC15" />
          <polygon points="32,14 38,32 32,50 26,32" fill="#FFE500" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "captain-marvel":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#1D4ED8" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 10L37 25H53L40 34L45 49L32 40L19 49L24 34L11 25H27L32 10Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case "falcon":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M10 38L26 18L32 30L38 18L54 38L32 34L10 38Z" fill="#2563EB" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );
    case "winter-soldier":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#334155" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="18" fill="#CBD5E1" stroke="#0D0D0D" strokeWidth="3" />
          <path d="M32 18L35.5 27H45L37 32.5L40 42L32 36L24 42L27 32.5L19 27H28.5L32 18Z" fill="#FF4D8D" stroke="#0D0D0D" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case "war-machine":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <rect x="16" y="18" width="32" height="28" rx="6" fill="#475569" stroke="#0D0D0D" strokeWidth="4" />
          <rect x="22" y="27" width="20" height="10" rx="2" fill="#E63946" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "star-lord":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#EA580C" stroke="#0D0D0D" strokeWidth="4" />
          <rect x="15" y="22" width="34" height="20" rx="5" fill="#0D0D0D" stroke="#FFE500" strokeWidth="3" />
          <circle cx="24" cy="32" r="5" fill="#FFE500" />
          <circle cx="40" cy="32" r="5" fill="#FFE500" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#0891B2" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="32,12 46,42 32,36 18,42" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="27" y="42" width="10" height="9" rx="2" fill="#FF4D8D" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "groot":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#15803D" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 48V24M32 32L20 22M32 28L44 19" stroke="#C6FF00" strokeWidth="5" strokeLinecap="round" />
          <circle cx="20" cy="21" r="5" fill="#FFE500" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="44" cy="18" r="5" fill="#FFE500" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="17" r="5" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    // === DOOMSDAY & NEW ERA ===
    case "mister-fantastic":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#0284C7" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="17" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3.5" />
          <path d="M34 20V44M24 34L34 20M22 34H42" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "invisible-woman":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="18" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="8 6" />
          <circle cx="32" cy="32" r="8" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3" />
        </svg>
      );
    case "human-torch":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#FFE500" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 10C44 22 48 34 32 52C16 34 20 22 32 10Z" fill="#F97316" stroke="#0D0D0D" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M32 24C38 30 39 38 32 46C25 38 26 30 32 24Z" fill="#FFE500" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );
    case "the-thing":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#B45309" stroke="#0D0D0D" strokeWidth="4" />
          <polygon points="18,22 32,14 46,22 46,42 32,50 18,42" fill="#F59E0B" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <path d="M18 22L32 32M46 22L32 32M32 32V50" stroke="#0D0D0D" strokeWidth="3" />
        </svg>
      );
    case "shang-chi":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#DC2626" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="24" cy="28" r="9" stroke="#FACC15" strokeWidth="4.5" />
          <circle cx="40" cy="28" r="9" stroke="#FACC15" strokeWidth="4.5" />
          <circle cx="32" cy="40" r="9" stroke="#FACC15" strokeWidth="4.5" />
        </svg>
      );
    case "moon-knight":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M39 14C26 14 17 22 17 32C17 42 26 50 39 50C31 46 26 39 26 32C26 25 31 18 39 14Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        </svg>
      );
    case "deadpool":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#B91C1C" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 6V58" stroke="#0D0D0D" strokeWidth="8" />
          <ellipse cx="21" cy="31" rx="7" ry="11" fill="#0D0D0D" />
          <ellipse cx="43" cy="31" rx="7" ry="11" fill="#0D0D0D" />
          <ellipse cx="21" cy="31" rx="4" ry="2.5" fill="#FFFFFF" />
          <ellipse cx="43" cy="31" rx="4" ry="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "wolverine":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#EAB308" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M21 12L23 52M32 10V54M43 12L41 52" stroke="#0D0D0D" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case "sentry":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#F59E0B" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="18" fill="#1E3A8A" stroke="#0D0D0D" strokeWidth="3.5" />
          <path d="M24 22H40L26 32H40L24 42" stroke="#FFE500" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "daredevil":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#991B1B" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M18 18L24 26M46 18L40 26" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="28" cy="36" r="9" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="36" cy="36" r="9" stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );
    // === ICONIC VILLAINS ===
    case "doctor-doom":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#14532D" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M18 18H46V36L32 50L18 36V18Z" fill="#CBD5E1" stroke="#0D0D0D" strokeWidth="4" strokeLinejoin="round" />
          <rect x="22" y="27" width="8" height="4" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="1.5" />
          <rect x="34" y="27" width="8" height="4" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="1.5" />
          <path d="M24 39H40" stroke="#0D0D0D" strokeWidth="3" />
        </svg>
      );
    case "thanos":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#581C87" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="32" r="9" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3" />
          <circle cx="32" cy="14" r="5" fill="#FF4D8D" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="48" cy="24" r="5" fill="#3B5BFF" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="48" cy="40" r="5" fill="#C6FF00" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="50" r="5" fill="#F97316" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="16" cy="40" r="5" fill="#A855F7" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="16" cy="24" r="5" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "loki":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#065F46" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M16 44C12 24 22 14 26 26M48 44C52 24 42 14 38 26" stroke="#FFE500" strokeWidth="6" strokeLinecap="round" />
          <rect x="24" y="34" width="16" height="10" rx="3" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3" />
        </svg>
      );
    case "ultron":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#1F2937" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M16 26L28 30L20 34Z" fill="#FF4D8D" />
          <path d="M48 26L36 30L44 34Z" fill="#FF4D8D" />
          <path d="M22 44L32 36L42 44" stroke="#FF4D8D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "kang":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#1E3A8A" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M20 14L32 50L44 14" stroke="#A855F7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="22" y="25" width="20" height="7" rx="2" fill="#00E5C3" stroke="#0D0D0D" strokeWidth="2.5" />
        </svg>
      );
    case "killmonger":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#18181B" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M18 16L24 48M32 14V50M46 16L40 48" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "green-goblin":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#4D7C0F" stroke="#0D0D0D" strokeWidth="4" />
          <circle cx="32" cy="34" r="14" fill="#A855F7" stroke="#0D0D0D" strokeWidth="3.5" />
          <path d="M32 20V12M26 24L38 24" stroke="#FFE500" strokeWidth="4" strokeLinecap="round" />
          <circle cx="27" cy="34" r="2.5" fill="#FFE500" />
          <circle cx="37" cy="34" r="2.5" fill="#FFE500" />
        </svg>
      );
    case "magneto":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#7F1D1D" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M20 18V34C20 42 25 48 32 48C39 48 44 42 44 34V18" stroke="#E2E8F0" strokeWidth="7" strokeLinecap="round" />
          <path d="M16 18H24M40 18H48" stroke="#FFE500" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "hela":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#064E3B" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 42L12 16M32 42L24 10M32 42L40 10M32 42L52 16" stroke="#C6FF00" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="32" cy="43" r="6" fill="#0D0D0D" stroke="#C6FF00" strokeWidth="3" />
        </svg>
      );
    case "venom":
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#09090B" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M16 20C24 22 28 30 28 36C20 34 14 28 16 20Z" fill="#FFFFFF" />
          <path d="M48 20C40 22 36 30 36 36C44 34 50 28 48 20Z" fill="#FFFFFF" />
          <path d="M20 45L26 40L32 46L38 40L44 45" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "spider-man":
    default:
      return (
        <svg {...c}>
          <circle cx="32" cy="32" r="27" fill="#E63946" stroke="#0D0D0D" strokeWidth="4" />
          <path d="M32 6V58M6 32H58M14 14L50 50M50 14L14 50" stroke="#0D0D0D" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="10" fill="#FFE500" stroke="#0D0D0D" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="3.5" fill="#0D0D0D" />
        </svg>
      );
  }
}
