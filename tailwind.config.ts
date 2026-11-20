import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#08090B",
          card: "#0F1114",
          raised: "#15181C",
          fg: "#ECEEF1",
          dim: "#9BA3AE",
          mute: "#6B7380",
          accent: "#C5F547",
          accent2: "#8B9CFF",
          warn: "#FFB454",
          ink: "#0B0D07"
        }
      },
      boxShadow: {
        soft: "0 1px 0 rgba(255,255,255,0.04) inset, 0 18px 50px -20px rgba(0,0,0,0.7)",
        glow: "0 0 0 1px rgba(197,245,71,0.25), 0 12px 40px -12px rgba(197,245,71,0.35)"
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.25rem"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"]
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" }
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" }
        },
        flow: {
          from: { strokeDashoffset: "24" },
          to: { strokeDashoffset: "0" }
        }
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        blink: "blink 1.8s ease-in-out infinite",
        flow: "flow 1.2s linear infinite"
      }
    }
  },
  plugins: []
}
export default config
