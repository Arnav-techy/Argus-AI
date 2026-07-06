import type { Config } from 'tailwindcss'

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
        serif: ["Lora", "ui-serif", "Georgia", "Cambria", "Times New Roman", "Times", "serif"],
      },
      colors: {
        "near-black": "#090909",
        "almost-white": "#f7f9fa",
        "soft-white": "#f0f0f0",
        "steel": "#828384",
        "graphite": "#474747",
        "iron": "#423738",
        "ash": "#6b6b6b",
        "signal-violet": "#af50ff",
        "lavender-mist": "#e1bdff",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "var(--color-near-black)",
        foreground: "var(--color-almost-white)",
        primary: {
          DEFAULT: "var(--color-signal-violet)",
          foreground: "var(--color-almost-white)",
        },
        secondary: {
          DEFAULT: "var(--color-iron)",
          foreground: "var(--color-almost-white)",
        },
        muted: {
          DEFAULT: "var(--color-graphite)",
          foreground: "var(--color-steel)",
        },
        accent: {
          DEFAULT: "var(--color-signal-violet)",
          foreground: "var(--color-almost-white)",
        },
        card: {
          DEFAULT: "var(--color-near-black)",
          foreground: "var(--color-almost-white)",
        },
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
        cards: "19.2px",
        pills: "1584px",
        buttons: "8px",
        smallcontrols: "6px",
      },
      boxShadow: {
        subtle: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
      },
      spacing: {
        4: "4px",
        8: "8px",
        12: "12px",
        16: "16px",
        20: "20px",
        24: "24px",
        32: "32px",
        40: "40px",
        48: "48px",
        64: "64px",
        72: "72px",
        80: "80px",
        96: "96px",
        128: "128px",
        136: "136px",
        160: "160px",
      },
      fontSize: {
        caption: ["10px", { lineHeight: "1", letterSpacing: "1.8px" }],
        "body-sm": ["14px", { lineHeight: "1.5" }],
        body: ["16px", { lineHeight: "1.5" }],
        subheading: ["20px", { lineHeight: "1", letterSpacing: "-0.2px" }],
        "heading-sm": ["32px", { lineHeight: "1.2", letterSpacing: "-0.32px" }],
        heading: ["48px", { lineHeight: "1.2", letterSpacing: "-0.48px" }],
        "heading-lg": ["64px", { lineHeight: "1.2", letterSpacing: "-0.64px" }],
        "section-stamp": ["74px", { lineHeight: "0.9", letterSpacing: "14.8px" }],
        display: ["88px", { lineHeight: "0.8", letterSpacing: "-2.64px" }],
        hero: ["146px", { lineHeight: "1.5" }],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

