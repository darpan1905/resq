/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fire-flicker-1": {
          "0%, 100%": { 
            transform: "scaleY(1) scaleX(1) rotate(-2deg)",
            opacity: "0.9"
          },
          "25%": { 
            transform: "scaleY(1.1) scaleX(0.9) rotate(-1deg)",
            opacity: "1"
          },
          "50%": { 
            transform: "scaleY(0.9) scaleX(1.1) rotate(-3deg)",
            opacity: "0.8"
          },
          "75%": { 
            transform: "scaleY(1.05) scaleX(0.95) rotate(-1.5deg)",
            opacity: "0.95"
          }
        },
        "fire-flicker-2": {
          "0%, 100%": { 
            transform: "scaleY(1) scaleX(1) rotate(0deg)",
            opacity: "1"
          },
          "20%": { 
            transform: "scaleY(1.15) scaleX(0.85) rotate(1deg)",
            opacity: "0.9"
          },
          "40%": { 
            transform: "scaleY(0.85) scaleX(1.15) rotate(-1deg)",
            opacity: "0.85"
          },
          "60%": { 
            transform: "scaleY(1.1) scaleX(0.9) rotate(2deg)",
            opacity: "0.95"
          },
          "80%": { 
            transform: "scaleY(0.95) scaleX(1.05) rotate(-0.5deg)",
            opacity: "0.9"
          }
        },
        "fire-flicker-3": {
          "0%, 100%": { 
            transform: "scaleY(1) scaleX(1) rotate(2deg)",
            opacity: "0.9"
          },
          "30%": { 
            transform: "scaleY(1.2) scaleX(0.8) rotate(3deg)",
            opacity: "1"
          },
          "60%": { 
            transform: "scaleY(0.8) scaleX(1.2) rotate(1deg)",
            opacity: "0.8"
          },
          "90%": { 
            transform: "scaleY(1.1) scaleX(0.9) rotate(2.5deg)",
            opacity: "0.95"
          }
        },
        "pulse-emergency": {
          "0%, 100%": { 
            transform: "scale(1)",
            opacity: "1"
          },
          "50%": { 
            transform: "scale(1.05)",
            opacity: "0.8"
          }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fire-flicker-1": "fire-flicker-1 1.5s ease-in-out infinite",
        "fire-flicker-2": "fire-flicker-2 1.8s ease-in-out infinite",
        "fire-flicker-3": "fire-flicker-3 1.3s ease-in-out infinite",
        "pulse-emergency": "pulse-emergency 2s ease-in-out infinite"
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
