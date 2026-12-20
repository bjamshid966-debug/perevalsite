import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#08121A",
        rock: "#11202B",
        slate2: "#1A2E3C",
        line: "#27414F",
        ice: "#BFE3E8",
        snow: "#F1F5F4",
        mist: "#8EA6B0",
        glow: "#E88E9C",
      },
      fontFamily: {
        display: ["Unbounded", "system-ui", "sans-serif"],
        body: ["Onest", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
