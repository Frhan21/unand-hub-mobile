/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#006b2a",
          container: "#018737",
          fixed: "#8cfa9b",
          "fixed-dim": "#6fdd81",
        },
        "on-primary": "#ffffff",
        "on-primary-container": "#f7fff2",
        secondary: {
          DEFAULT: "#006e1c",
          container: "#91f78e",
        },
        "on-secondary-container": "#00731e",
        tertiary: "#a33254",
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
          "on-container": "#93000a",
        },
        background: "#f8faf9",
        surface: "#f8faf9",
        "surface-dim": "#d8dad9",
        "surface-container": {
          lowest: "#ffffff",
          low: "#f2f4f3",
          DEFAULT: "#eceeed",
          high: "#e6e9e8",
          highest: "#e1e3e2",
        },
        "on-surface": "#191c1c",
        "on-surface-variant": "#3e4a3e",
        outline: "#6e7a6d",
        "outline-variant": "#bdcaba",
      },
      fontFamily: {
        headline: ["Manrope_600SemiBold", "sans-serif"],
        "headline-bold": ["Manrope_800ExtraBold", "sans-serif"],
        "headline-light": ["Manrope_400Regular", "sans-serif"],
        body: ["Inter_400Regular", "sans-serif"],
        "body-medium": ["Inter_500Medium", "sans-serif"],
        "body-bold": ["Inter_600SemiBold", "sans-serif"],
        mono: ["ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      boxShadow: {
        ambient: "0px 8px 24px 0px rgba(25, 28, 28, 0.06)",
      },
    },
  },
  plugins: [],
};
