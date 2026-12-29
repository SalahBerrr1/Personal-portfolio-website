/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./frontend/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-jetbrains-mono)",
          "var(--font-arabic)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "var(--font-arabic)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
}

