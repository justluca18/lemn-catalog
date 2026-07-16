import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F7F4EE",       // fundal principal, cald, nu alb steril
        sawdust: "#E8DCC8",    // fundal secundar / carduri
        espresso: "#2B2119",   // text principal, aproape negru cald
        cedar: "#8C5A3C",      // brun cald - accent structural
        moss: "#4B5D3A",       // accent verde - CTA-uri, prețuri, badge-uri
        rust: "#A6542B",       // accent secundar - hover, alerte discrete
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "3px",
      },
    },
  },
  plugins: [],
};

export default config;
