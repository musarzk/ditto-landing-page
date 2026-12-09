import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "3.25rem",
      },
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1f5eb8",
          950: "#143d78",
          900: "#1a4d96",
          800: "#1f5eb8",
          700: "#1f5eb8",
          600: "#3b82e6",
        },
        coolblue: {
          DEFAULT: "#1f5eb8",
          light: "#b8d4ff",
          soft: "#eaf2ff",
        },
        charcoal: {
          DEFAULT: "#17212b",
          muted: "#43525e",
          subtle: "#71818d",
        },
        lightgrey: {
          DEFAULT: "#f3f6f7",
          border: "#e2e8ec",
        },
        gold: {
          DEFAULT: "#c59b43",
          muted: "#b58d38",
          soft: "#f7f1e3",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-manrope)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 32px -8px rgba(39, 114, 219, 0.09)",
        "card-hover": "0 20px 44px -10px rgba(39, 114, 219, 0.16)",
        panel: "0 18px 50px rgba(39, 114, 219, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
