/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [
    function({ addVariant }) {
      addVariant('pink', '.pink &')
      addVariant('blue', '.blue &')
      addVariant('green', '.green &')
      addVariant('purple', '.purple &')
    }
  ],
}
