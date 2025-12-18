import daisyui from "daisyui"

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}", "./public/index.html"],
  theme: {
    extend: {},
  },
  plugins: [
    daisyui,
    function ({ addUtilities }) {
      addUtilities({
        ".no-scrollbar": {
          /* Firefox */
          "scrollbar-width": "none",
          /* Chrome, Safari, Edge */
          "&::-webkit-scrollbar": {
            display: "none",
          },
        },
      })
    },
  ],
  daisyui: {
    themes: false, // Disable all themes on DaisyUI
  },
}
