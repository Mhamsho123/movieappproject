/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // was "priimary" and "##191970"
        primary: "#191970",
        secondary: '##800080',
        //light mode variations
        light: {
          100: '##800080',
          200: '#A8B5DB',
          300: '#9CAFAB'
        },
        dark: {
          100: '#221f3d',
          200: '#0f0d23'
        },
        accent: '#AB8BFF'

      },
    },
  },
  plugins: [],
};
