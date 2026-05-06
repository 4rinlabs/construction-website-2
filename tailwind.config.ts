import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        charcoal: {
          DEFAULT: "#1c1c1e",
          50: "#f5f5f5",
          100: "#e8e8e8",
          200: "#d1d1d1",
          300: "#a0a0a0",
          400: "#707070",
          500: "#4a4a4a",
          600: "#2d2d30",
          700: "#252528",
          800: "#1c1c1e",
          900: "#0f0f10",
        },
        gold: {
          DEFAULT: "#c9973a",
          50: "#fdf8ee",
          100: "#f9f0d6",
          200: "#f2dfac",
          300: "#e8c678",
          400: "#dca94a",
          500: "#c9973a",
          600: "#a97928",
          700: "#865d1f",
          800: "#6b4a1a",
          900: "#4a3210",
        },
        navy: {
          DEFAULT: "#1a3a8f",
          50: "#e8eef9",
          100: "#d1ddf3",
          200: "#a3bbe6",
          300: "#6e94d5",
          400: "#4070c4",
          500: "#2952c4",
          600: "#1a3a8f",
          700: "#142d6e",
          800: "#0d2052",
          900: "#071236",
        },
        steel: "#718096",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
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
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem, 8vw, 7rem)", { lineHeight: "1.0", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.8rem, 6vw, 5.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.2rem, 4.5vw, 4rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.8rem, 3.5vw, 3rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.5rem, 2.5vw, 2.2rem)", { lineHeight: "1.2" }],
      },
      backgroundImage: {
        "blueprint-grid": "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "gold-gradient": "linear-gradient(135deg, #c9973a 0%, #e8c678 50%, #c9973a 100%)",
        "navy-gradient": "linear-gradient(135deg, #1a3a8f 0%, #2952c4 100%)",
        "dark-gradient": "linear-gradient(135deg, #1c1c1e 0%, #2d2d30 100%)",
      },
      backgroundSize: {
        "blueprint": "60px 60px",
      },
      animation: {
        "float": "float 4s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "scroll-down": "scrollDown 2s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "slide-up": "slideUp 0.6s ease both",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scrollDown: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      boxShadow: {
        "gold": "0 4px 24px rgba(201, 151, 58, 0.3)",
        "gold-lg": "0 8px 48px rgba(201, 151, 58, 0.4)",
        "navy": "0 4px 24px rgba(26, 58, 143, 0.3)",
        "navy-lg": "0 12px 60px rgba(26, 58, 143, 0.4)",
        "card": "0 2px 24px rgba(0,0,0,0.06)",
        "card-hover": "0 12px 48px rgba(0,0,0,0.12)",
        "glass": "0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.1)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [animate],
};

export default config;
