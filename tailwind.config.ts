import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#07060d", panel: "#100d1c", line: "#251e3d", neon: "#a855f7", hot: "#ff2d55", ice: "#38bdf8" },
    fontFamily: { display: ["Impact", "Haettenschweiler", "'Arial Narrow Bold'", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
