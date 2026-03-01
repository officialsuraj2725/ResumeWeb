/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
extend: {
  colors: {
    cyberBg: "#05060f",
    cyberPrimary: "#22d3ee",
    cyberAccent: "#10b981",
    cyberMagenta: "#ec4899",
    cyberText: "#e5e7eb",
    cyberMuted: "#94a3b8",
  },
},

  },
  plugins: [],
};
