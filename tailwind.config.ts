import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        web3: {
          black: "#0a0a0f",
          "deep-blue": "#0d1117",
          purple: "#1a0a2e",
          "neon-cyan": "#00f5ff",
          "neon-violet": "#a855f7",
          accent: "#7c3aed",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-sora)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-web3":
          "linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0d1117 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 245, 255, 0.3)",
        "glow-violet": "0 0 20px rgba(168, 85, 247, 0.3)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 20px rgba(0, 245, 255, 0.3)" },
          "50%": { opacity: "0.8", boxShadow: "0 0 30px rgba(0, 245, 255, 0.5)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
