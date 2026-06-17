
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        // script: ["var(--font-arizonia), '"],
        script: ["Arizonia", "cursive"],
        outfit: ["Outfit", "sans-serif"],
        // retro: ["var(--font-retrosome)"],
  retro: ["var(--font-retrosome)"],



      },
    },
  },
  plugins: [],
};


// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/app/**/*.{js,ts,jsx,tsx}",
//     "./src/components/**/*.{js,ts,jsx,tsx}",
//   ],
//  theme: {
//   extend: {
//     fontFamily: {
//       sans: ['var(--font-inter)', 'sans-serif'],
//     },
//   },
// },
//   plugins: [],
// };



// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./app/**/*.{js,ts,jsx,tsx}",
//     "./pages/**/*.{js,ts,jsx,tsx}",
//     "./components/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: "#1E40AF",   // main brand blue
//         secondary: "#D1D8E8", // light blue background
//         primaryText: "#0F172A",
//       },
//     },
//   },
//   plugins: [require("tailwindcss-animate")],
// };



