import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // backgroundImage: {
      // },
      fontFamily: {
        sans: ["var(--font-exo2)", "sans-serif"],
        orbitron: ["var(--font-orbitron)", "sans-serif"],
      },
      colors: {
        primary_gray: "#979997",
        primary_black: "#0c061d",
        primary_green: "#73c676",
        secondary_green: "#f2fff3",
        body_background: "#0b1022",
        panel: "#151c38"
      }

    },
  },
  plugins: [],
};
export default config;


// Green - #73c676
// Grey - #979997
// Black - #0c061d
