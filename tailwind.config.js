/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#2D7A3A',
        secondary: '#1A5B6B',
        accent: '#E8A942',
        background: '#F5F3F0',
        text: '#2C3E50',
        functional: {
          restroom: '#3B82F6',
          firstAid: '#EF4444',
          food: '#F97316',
        },
      },
    },
  },
  plugins: [],
}
