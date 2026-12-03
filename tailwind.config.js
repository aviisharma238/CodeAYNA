/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    {
      pattern: /animate-float[1-4]/,
    },
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          crimson: "#B40023",
          "crimson-deep": "#8F001B",
          "crimson-bright": "#D4163B",
        },
        surface: {
          cream: "#FCF0D6",
          "cream-200": "#F2E1BE",
          "cream-300": "#E5CEA0",
          obsidian: "#120A0C",
          card: "#1B1013",
          elevated: "#241519",
        },
        ink: {
          dark: "#1A0D10",
          "dark-muted": "#5C4348",
          light: "#FCF0D6",
          muted: "#C4B193",
        },
        border: {
          dark: "#351E24",
          cream: "#E0CAA0",
        },
      },
      fontFamily: {
        display: ["var(--font-instrument-serif)", "Georgia", "serif"],
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        float1: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(6px, -6px, 0)" },
        },
        float2: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(-6px, 6px, 0)" },
        },
        float3: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(5px, 5px, 0)" },
        },
        float4: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(-5px, -5px, 0)" },
        },
        marqueeLeft: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        marqueeRight: {
          "0%": { transform: "translate3d(-50%, 0, 0)" },
          "100%": { transform: "translate3d(0, 0, 0)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translate3d(0, 14px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
      },
      animation: {
        float1: "float1 5s ease-in-out infinite",
        float2: "float2 6s ease-in-out infinite",
        float3: "float3 7s ease-in-out infinite",
        float4: "float4 4.5s ease-in-out infinite",
        marqueeLeft: "marqueeLeft 38s linear infinite",
        marqueeRight: "marqueeRight 42s linear infinite",
        "fade-in": "fadeInUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
