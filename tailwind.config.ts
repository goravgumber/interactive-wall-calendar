import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-cormorant)"],
        body: ["var(--font-dm-sans)"],
      },
      colors: {
        bg: "#F5F0E8",
        frame: "#FFFFFF",
        text: "#1A1A2E",
        accent: "#E8634A",
        ghost: "#9CA3AF",
        line: "#E5DDD0",
      },
    },
  },
  plugins: [],
};

export default config;
