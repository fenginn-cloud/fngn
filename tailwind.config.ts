import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // Values live in app/globals.css, once per theme.
      colors: {
        background: token("background"),
        surface: token("surface"),
        raised: token("raised"),
        card: token("card"),
        "surface-2": token("surface-2"),
        inverse: {
          DEFAULT: token("inverse"),
          foreground: token("inverse-foreground"),
        },
        media: token("media"),
        foreground: token("foreground"),
        muted: token("muted"),
        subtle: token("subtle"),
        danger: token("danger"),
        control: token("control"),
        accent: {
          DEFAULT: token("accent"),
          fill: token("accent-fill"),
          "fill-hover": token("accent-fill-hover"),
          text: token("accent-text"),
        },
        "on-accent": token("on-accent"),
        line: "var(--line)",
        edge: "var(--edge)",
      },
      backgroundImage: {
        art: "var(--art)",
      },
      fontFamily: {
        display: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        highlight: "var(--shadow-highlight)",
        pop: "var(--shadow-pop)",
        glow: "var(--shadow-glow)",
        "float-accent": "var(--shadow-float-accent)",
        "float-whatsapp": "var(--shadow-float-whatsapp)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.6" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        marquee: "marquee 40s linear infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-ring": "pulse-ring 3s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
