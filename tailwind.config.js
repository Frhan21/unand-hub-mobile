/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#018737",
          container: "#006B2A",
          fixed: "#DDF5E3",
          "fixed-dim": "#B7E7C2",
        },
        "on-primary": "#ffffff",
        "on-primary-container": "#F2FFF5",
        secondary: {
          DEFAULT: "#4CAF50",
          container: "#DDF3DE",
        },
        "on-secondary-container": "#174D24",
        tertiary: "#FFDD00",
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
          "on-container": "#93000a",
        },
        background: "#F5F7F6",
        surface: "#F5F7F6",
        "surface-dim": "#DCE2DE",
        "surface-container": {
          lowest: "#FFFFFF",
          low: "#EEF1EF",
          DEFAULT: "#E9EDEA",
          high: "#E2E7E3",
          highest: "#DCE2DE",
        },
        "on-surface": "#1D2920",
        "on-surface-variant": "#506055",
        outline: "#718076",
        "outline-variant": "#D5DDD6",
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
