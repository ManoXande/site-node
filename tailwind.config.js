/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#00E599", // A sharper, more laser-like tech green
          secondary: "#00B176",
        },
        ink: {
          900: "#FAFAFA", // Primary text (pure/off-white)
          800: "#E5E5E5",
          700: "#A3A3A3", // Secondary text 
          500: "#737373", // Muted text
        },
        surface: {
          page: "#000000", // Dark mode default for high-ticket tech feel
          section: "#0A0A0A",
          card: "#121212",
        },
      },
      fontFamily: {
        display: ['"Atyp Display"', "Inter", "system-ui", "sans-serif"],
        text: ['"Atyp Text"', "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0, 0, 0, 0.4)",
        emphasis: "0 16px 40px rgba(0, 229, 153, 0.15)", // Green laser glow
        glass: "inset 0 1px 0 0 rgba(255,255,255,0.05)",
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      },
      maxWidth: {
        "content-reading": "68ch",
      },
    },
  },
  plugins: [],
};
