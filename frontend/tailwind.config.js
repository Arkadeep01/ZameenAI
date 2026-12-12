/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          900: "#1e293b",
          800: "#0f172a",
          700: "#334155",
          600: "#475569",
          500: "#64748b",
          400: "#94a3b8",
          300: "#cbd5e1",
          200: "#e2e8f0",
          100: "#f1f5f9",
          50: "#f8fafc",
        },
        sovereign: {
          950: "#050B14",
          900: "#08111E",
          850: "#0D192B",
          800: "#13233B",
          700: "#1E3557",
        },
        paper: {
          50: "#FAF9F6",
          100: "#F4F2EC",
          200: "#E7E3D8",
        },
        civic: {
          saffron: "#D97706",
          emerald: "#059669",
          indigo: "#1D4ED8",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
