import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Laranja queimado — inspirado na fachada original
        ember: {
          DEFAULT: "#cf5a1e",
          50: "#fdf3ec",
          100: "#f9e2d3",
          200: "#f1c1a0",
          300: "#e89a6c",
          400: "#dd7440",
          500: "#cf5a1e",
          600: "#a8430f",
          700: "#7f320b",
          800: "#572208",
          900: "#341404",
        },
        // Preto carvão — profundidade e contraste
        charcoal: {
          DEFAULT: "#14110e",
          50: "#f4f1ee",
          100: "#e7e1db",
          200: "#cabfb4",
          300: "#a8988a",
          400: "#857764",
          500: "#6a5d4d",
          600: "#544a3e",
          700: "#3c352c",
          800: "#241f1a",
          900: "#14110e",
          950: "#0c0a08",
        },
        // Branco quente — legibilidade e equilíbrio
        warmwhite: {
          DEFAULT: "#f6efe4",
          50: "#fdfaf5",
          100: "#f6efe4",
          200: "#ece0cf",
        },
        // Azul profundo — cor secundária (personagem original)
        deepblue: {
          DEFAULT: "#16233f",
          100: "#dde3ee",
          300: "#7d8db0",
          500: "#16233f",
          700: "#0f1930",
          900: "#0a1122",
        },
        // Vermelho escuro — cor secundária (personagem original)
        darkred: {
          DEFAULT: "#7a1f1f",
          300: "#b35c5c",
          500: "#7a1f1f",
          700: "#561414",
          900: "#350b0b",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-1": ["clamp(2.75rem, 7vw, 6.5rem)", { lineHeight: "0.96", letterSpacing: "-0.02em" }],
        "display-2": ["clamp(2.25rem, 5vw, 4.25rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-3": ["clamp(1.75rem, 3.5vw, 3rem)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "shimmer": "shimmer 2.2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
