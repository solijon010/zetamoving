import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          mint: "#DDF0EA",
          mintDark: "#C9E6DC",
          orange: "#FF6F42",
          orangeDark: "#E85C30",
          navy: "#373660",
          navyDark: "#2A2950",
          gray: "#78808C",
          grayLight: "#F5F6F8",
          green: "#074829"
        }
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 10px 30px -8px rgba(55, 54, 96, 0.15)",
        pill: "0 8px 30px -10px rgba(0,0,0,0.15)"
      }
    }
  },
  plugins: []
};
export default config;
