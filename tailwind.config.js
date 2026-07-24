/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        linen: "#F7F1E6",
        "linen-deep": "#EFE5D3",
        ink: "#221C16",
        "ink-soft": "#5B5148",
        walnut: "#6B4226",
        "walnut-dark": "#43290F",
        brass: "#B08D57",
        sage: "#6E7C59",
        brick: "#A63D2F",
        line: "rgba(34,28,22,0.14)",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ['"Work Sans"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      borderRadius: {
        card: "3px",
      },
      boxShadow: {
        card: "0 18px 40px rgba(34,28,22,0.12)",
        drawer: "-14px 0 40px rgba(0,0,0,0.2)",
        ribbon: "0 3px 8px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};
