/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",      // App Router pages
    "./components/**/*.{js,ts,jsx,tsx}" // Components
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc",
        foreground: "#111827",
        primary: "#4f46e5",
        muted: "#6b7280",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(90deg, #4f46e5, #9333ea)",
        "gradient-hero": "linear-gradient(180deg, #e0f2fe, #fdf2f8)",
        "grid-pattern": "repeating-linear-gradient(0deg, #e5e7eb 0px, #e5e7eb 1px, transparent 1px, transparent 20px)",
      },
      boxShadow: {
        glow: "0 0 15px rgba(79, 70, 229, 0.4)",
        elevated: "0 4px 6px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};
