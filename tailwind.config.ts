import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050E1D",
          900: "#0B1F3A",
          850: "#0F2747",
          800: "#143159",
          700: "#1E467A"
        },
        surface: {
          DEFAULT: "#F5F7FA",
          warm: "#FAF8F5",
          elevated: "#FFFFFF"
        },
        steel: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B"
        },
        accent: {
          400: "#F58436",
          500: "#E86A17",
          600: "#C95409",
          700: "#A34105"
        },
        brass: {
          300: "#FCD34D",
          400: "#F59E0B",
          500: "#D97706"
        },
        whatsapp: {
          500: "#16A34A",
          600: "#128C4A",
          700: "#0E723C"
        }
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-telugu)",
          "var(--font-devanagari)",
          "system-ui",
          "-apple-system",
          "sans-serif"
        ],
        heading: [
          "var(--font-manrope)",
          "var(--font-telugu)",
          "var(--font-devanagari)",
          "system-ui",
          "-apple-system",
          "sans-serif"
        ]
      },
      boxShadow: {
        plate: "0 1px 2px rgba(11, 31, 58, 0.05), 0 12px 32px -8px rgba(11, 31, 58, 0.10)",
        "plate-hover": "0 4px 12px rgba(11, 31, 58, 0.08), 0 24px 48px -12px rgba(11, 31, 58, 0.18)",
        forge: "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 20px 50px -15px rgba(5, 14, 29, 0.65)"
      }
    }
  },
  plugins: []
};

export default config;
