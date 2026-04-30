/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca"
        },
        accent: {
          500: "#8b5cf6",
          600: "#7c3aed"
        }
      },
      boxShadow: {
        soft: "0 15px 35px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at top left, rgba(99,102,241,0.20), transparent 30%), radial-gradient(circle at bottom right, rgba(139,92,246,0.16), transparent 24%)"
      }
    }
  },
  plugins: []
};
