import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        saffron: { 50: "#FFF4EC", 100: "#FFE4D1", 200: "#FFC6A0", 400: "#F5843F", 500: "#EC6223", 600: "#D24E13", 700: "#A93B0D" },
        plum: { 50: "#F6F1F8", 100: "#EBE1F0", 200: "#D3C0DE", 400: "#7A5690", 500: "#4B2E5B", 600: "#3D2449", 700: "#2E1A38", 800: "#21122A", 900: "#160B1D" },
        gold: { 300: "#F0D27A", 400: "#E8B04A", 500: "#C9922E", 600: "#A8761C" },
        cream: "#FBF7F2",
        sand: "#F3ECE2",
        ink: "#24172C",
      },
      fontFamily: {
        display: ["Eczar", "Georgia", "serif"], // heritage headings
        brand: ["Poppins", "system-ui", "sans-serif"], // wordmark, matches the logo
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1240px" },
      keyframes: {
        "slow-spin": { to: { transform: "rotate(360deg)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "modal-up": { from: { transform: "translateY(100%)" }, to: { transform: "translateY(0)" } },
        "modal-in": { from: { opacity: "0", transform: "translateY(16px) scale(.96)" }, to: { opacity: "1", transform: "none" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        ping2: { "0%": { transform: "scale(1)", opacity: "0.6" }, "100%": { transform: "scale(2.6)", opacity: "0" } },
      },
      animation: {
        "slow-spin": "slow-spin 60s linear infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        ping2: "ping2 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
