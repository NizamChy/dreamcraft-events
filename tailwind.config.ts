import type { Config } from "tailwindcss";

// The colours of the logo's petals, on plum.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: "#2b1038", light: "#4a1d63" },
        magenta: { DEFAULT: "#b0277f", light: "#f49ad2" },
        sky: "#2f9df4",
        coral: "#f4775a",
        mist: "#f6f2f9",
        // Names the shared form controls use.
        card: "#ffffff",
        input: "#a393ad",
        ring: "#b0277f",
        muted: { DEFAULT: "#ebe3f1", foreground: "#66566f" },
        primary: { DEFAULT: "#b0277f", foreground: "#ffffff" },
        destructive: { DEFAULT: "#b3261e", foreground: "#ffffff" },
      },
      fontFamily: {
        sans: ["Figtree Variable", "system-ui", "sans-serif"],
        script: ["Great Vibes", "cursive"],
      },
    },
  },
  plugins: [],
} satisfies Config;
