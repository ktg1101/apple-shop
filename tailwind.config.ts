import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"], content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#1d1d1f", mist: "#f5f5f7", electric: "#0071e3" }, borderRadius: { xl: "1.25rem", "2xl": "1.75rem" } } }, plugins: []
};
export default config;
