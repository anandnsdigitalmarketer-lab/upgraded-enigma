/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        "on-primary": "#ffffff",
        secondary: "#5d5f5f",
        background: "#fbf9f9",
        "on-background": "#1b1c1c",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f5f3f3",
        "surface-container": "#efeded",
        "surface-container-high": "#e9e8e7",
        "surface-container-highest": "#e4e2e2",
        "surface-dim": "#dbdad9",
        "outline-variant": "#cfc4c5",
        outline: "#7e7576",
      },
      fontFamily: {
        bodoni: ["var(--font-inter)", "'Inter'", "sans-serif"],
        hanken: ["var(--font-inter)", "'Inter'", "sans-serif"],
        sans: ["var(--font-inter)", "'Inter'", "sans-serif"],
      },
      spacing: {
        "margin-desktop": "64px",
        "margin-mobile": "24px",
        gutter: "32px",
        unit: "8px",
      },
      backgroundImage: {
        "radial-spotlight": "radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)",
      }
    },
  },
  plugins: [],
};
