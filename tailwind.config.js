/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1a1a",
        ink: "#0c0c0c",
        gold: "#D4AF37",
        champagne: "#f4e6bc",
        mist: "#f8f5ed"
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        serif: ["Cormorant Garamond", "Georgia", "serif"]
      },
      boxShadow: {
        gold: "0 20px 70px rgba(212, 175, 55, 0.18)"
      }
    }
  },
  plugins: []
};
