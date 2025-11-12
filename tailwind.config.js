/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#111827",
          foreground: "#ffffff",
          dark: "#0b1220",
          light: "#374151",
          accent: "#6366f1"
        }
      },
      boxShadow: {
        card: "0 10px 25px -10px rgba(0,0,0,0.25)"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" }
        }
      },
      animation: {
        shimmer: "shimmer 1.5s infinite linear"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(1200px 600px at 100% 0%, rgba(99,102,241,0.25), transparent 60%), radial-gradient(800px 500px at 0% 100%, rgba(17,24,39,0.6), transparent 60%)"
      }
    }
  },
  plugins: []
};


