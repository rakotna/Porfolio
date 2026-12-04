/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0D1117", // fond de page
        surface: "#161B22", // cartes, barres
        line: "#30363D", // bordures
        heading: "#E6EDF3", // titres
        body: "#C9D1D9", // texte courant
        muted: "#8B949E", // texte secondaire (contraste AA ≈ 6:1)
        accent: "#22D3EE", // cyan
        success: "#27C93F",
        warning: "#FFBD2E",
        danger: "#FF5F56",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
