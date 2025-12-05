/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#256af4",
        "background-light": "#f5f6f8",
        "background-dark": "#101622",
        "content-light": "#ffffff",
        "content-dark": "#182234",
        "text-primary-light": "#111318",
        "text-primary-dark": "#f0f1f5",
        "text-secondary-light": "#606e8a",
        "text-secondary-dark": "#a0aec0",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
