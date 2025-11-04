/** @type {import('tailwindcss').Config} */
const flowbite = require('flowbite/plugin');
const flowbiteReact = require("flowbite-react/plugin/tailwindcss");

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    ".flowbite-react\\class-list.json"
  ],
  theme: {
    extend: {},
  },
  plugins: [flowbiteReact],
}