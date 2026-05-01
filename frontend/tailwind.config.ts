import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["var(--font-nunito)", "sans-serif"],
        roboto: ["var(--font-roboto)", "sans-serif"],
        cuprum: ["var(--font-cuprum)", "sans-serif"],
      },
      colors: {
        primary: "#00a859",
        secondary: "#004d26",
        accent: "#ffcc00",
      },
    },
  },
  plugins: [],
};
export default config;
