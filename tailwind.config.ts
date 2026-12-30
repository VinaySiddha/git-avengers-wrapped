import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        display: ["var(--font-bricolage)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        cream: "#FFFDF5",
        ink: "#0D0D0D",
        limePop: "#C6FF00",
        yellowPop: "#FFE500",
        pinkPop: "#FF4D8D",
        cobaltPop: "#3B5BFF",
        mintPop: "#00E5C3",
        orangePop: "#FF7A1A",
      },
      boxShadow: {
        "brut-sm": "3px 3px 0px #0D0D0D",
        brut: "6px 6px 0px #0D0D0D",
        "brut-lg": "10px 10px 0px #0D0D0D",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        cardPop: {
          "0%": { opacity: "0", transform: "translateY(14px) rotate(-0.8deg) scale(0.97)" },
          "100%": { opacity: "1", transform: "translateY(0) rotate(0deg) scale(1)" },
        },
        swipeNext: {
          "0%": { opacity: "0", transform: "translateX(42px) scale(0.96) rotate(1.2deg)" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1) rotate(0deg)" },
        },
        swipePrev: {
          "0%": { opacity: "0", transform: "translateX(-42px) scale(0.96) rotate(-1.2deg)" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1) rotate(0deg)" },
        },
        heroSlam: {
          "0%": { opacity: "0", transform: "scale(1.45) rotate(-8deg)" },
          "65%": { opacity: "1", transform: "scale(0.96) rotate(2deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(-2deg)" },
        },
        staggerRise: {
          "0%": { opacity: "0", transform: "translateY(18px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        shimmerSweep: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" },
        },
        stampSlam: {
          "0%": { opacity: "0", transform: "scale(2.1) rotate(-14deg)" },
          "70%": { opacity: "1", transform: "scale(0.95) rotate(-4deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(-5deg)" },
        },
        progressFill: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        eqBounce: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        floatReaction: {
          "0%": { opacity: "1", transform: "translateY(0) scale(0.75)" },
          "45%": { opacity: "1", transform: "translateY(-190px) scale(1.25)" },
          "100%": { opacity: "0", transform: "translateY(-360px) scale(0.9)" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(198,255,0,0.65)" },
          "70%": { boxShadow: "0 0 0 12px rgba(198,255,0,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(198,255,0,0)" },
        },
        textFall: {
          "0%": { opacity: "0", transform: "translateY(-44px) rotate(-5deg) scale(1.06)" },
          "68%": { opacity: "1", transform: "translateY(5px) rotate(1.5deg) scale(0.99)" },
          "100%": { opacity: "1", transform: "translateY(0) rotate(0deg) scale(1)" },
        },
        cursorBlink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        boxFlyLeft: {
          "0%": { opacity: "0", transform: "translate3d(-90px, 0, 0) rotate(-4deg) scale(0.9)" },
          "70%": { opacity: "1", transform: "translate3d(8px, 0, 0) rotate(1deg) scale(1.02)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)" },
        },
        boxFlyRight: {
          "0%": { opacity: "0", transform: "translate3d(90px, 0, 0) rotate(4deg) scale(0.9)" },
          "70%": { opacity: "1", transform: "translate3d(-8px, 0, 0) rotate(-1deg) scale(1.02)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)" },
        },
        boxFlyUp: {
          "0%": { opacity: "0", transform: "translate3d(0, 72px, 0) scale(0.92)" },
          "70%": { opacity: "1", transform: "translate3d(0, -6px, 0) scale(1.02)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0) scale(1)" },
        },
        boxFlyDown: {
          "0%": { opacity: "0", transform: "translate3d(0, -72px, 0) scale(0.92)" },
          "70%": { opacity: "1", transform: "translate3d(0, 6px, 0) scale(1.02)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0) scale(1)" },
        },
        boxSpinIn: {
          "0%": { opacity: "0", transform: "scale(0.55) rotate(-14deg)" },
          "68%": { opacity: "1", transform: "scale(1.05) rotate(2deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(0deg)" },
        },
        ribbonLeft: {
          "0%": { transform: "translate3d(0%, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        ribbonRight: {
          "0%": { transform: "translate3d(-50%, 0, 0)" },
          "100%": { transform: "translate3d(0%, 0, 0)" },
        },
        driftBlock: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-8deg)" },
          "50%": { transform: "translate3d(28px, -22px, 0) rotate(6deg)" },
        },
        driftBlockRev: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(8deg)" },
          "50%": { transform: "translate3d(-30px, 24px, 0) rotate(-6deg)" },
        },
        beatPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.24" },
          "50%": { transform: "scale(1.16)", opacity: "0.42" },
        },
        barGrowX: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        stripeMove: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "40px 0" },
        },
        eyeCatch: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.035)" },
        },
        floatChip: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        marquee: "marquee 24s linear infinite",
        "card-pop": "cardPop 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "swipe-next": "swipeNext 0.36s cubic-bezier(0.18, 0.9, 0.25, 1) forwards",
        "swipe-prev": "swipePrev 0.36s cubic-bezier(0.18, 0.9, 0.25, 1) forwards",
        "hero-slam": "heroSlam 0.52s cubic-bezier(0.2, 1.15, 0.35, 1) forwards",
        "stagger-rise": "staggerRise 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
        "shimmer-sweep": "shimmerSweep 2.6s ease-in-out infinite",
        "stamp-slam": "stampSlam 0.38s cubic-bezier(0.18, 0.89, 0.32, 1.25) forwards",
        "progress-fill": "progressFill 6.2s linear forwards",
        "eq-1": "eqBounce 0.55s ease-in-out infinite",
        "eq-2": "eqBounce 0.42s ease-in-out 0.12s infinite",
        "eq-3": "eqBounce 0.62s ease-in-out 0.2s infinite",
        "float-reaction": "floatReaction 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pulse-ring": "pulseRing 2.1s infinite",
        "text-fall": "textFall 0.58s cubic-bezier(0.22, 1.2, 0.36, 1) both",
        "cursor-blink": "cursorBlink 0.9s steps(1, end) infinite",
        "box-left": "boxFlyLeft 0.56s cubic-bezier(0.18, 1.05, 0.3, 1) both",
        "box-right": "boxFlyRight 0.56s cubic-bezier(0.18, 1.05, 0.3, 1) both",
        "box-up": "boxFlyUp 0.54s cubic-bezier(0.18, 1.05, 0.3, 1) both",
        "box-down": "boxFlyDown 0.54s cubic-bezier(0.18, 1.05, 0.3, 1) both",
        "box-spin": "boxSpinIn 0.58s cubic-bezier(0.2, 1.15, 0.32, 1) both",
        "ribbon-left": "ribbonLeft 16s linear infinite",
        "ribbon-right": "ribbonRight 19s linear infinite",
        "drift-a": "driftBlock 7.5s ease-in-out infinite",
        "drift-b": "driftBlockRev 9s ease-in-out infinite",
        "beat-pulse": "beatPulse 1.9s ease-in-out infinite",
        "bar-grow-x": "barGrowX 0.85s cubic-bezier(0.22, 1, 0.36, 1) both",
        "stripe-move": "stripeMove 1.1s linear infinite",
        "eye-catch": "eyeCatch 2.6s ease-in-out infinite",
        "float-chip": "floatChip 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
