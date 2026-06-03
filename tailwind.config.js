/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        irish: ['"Irish Grover"', 'cursive'],
        logo: ['"UnifrakturCook"', 'cursive'],
      },

      /* ===== Animations ===== */
      animation: {
        spinSlow: "spin 20s linear infinite",
        float: "float 6s ease-in-out infinite",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
      },
    },
  },
  plugins: [],
};
