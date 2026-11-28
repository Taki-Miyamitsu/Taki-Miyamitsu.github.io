/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme")
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue,mjs}"],
  darkMode: "class", // allows toggling dark mode manually
  theme: {
    extend: {
      fontFamily: {
        // English geometric display + system CJK sans (no external font CDN)
        display: ["Space Grotesk", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "sans-serif"],
        sans: ["Space Grotesk", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "sans-serif"],
        mono: ["JetBrains Mono Variable", "ui-monospace", "monospace"],
        // reserved for essay bodies only
        serif: ["Songti SC", "STSong", "Noto Serif SC", ...defaultTheme.fontFamily.serif],
      },
      transitionTimingFunction: {
        precision: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}
