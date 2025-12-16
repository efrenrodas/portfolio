/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta neo-geek sugerida en el plan
        geek: {
          dark: '#0a0a0a', // Fondo oscuro
          light: '#ffffff',
          accent: '#00ff9d', // Cian/Verde neon
          secondary: '#ff00ff', // Magenta neon
          gray: '#1a1a1a',
        }
      },
      fontFamily: {
        mono: ['"Fira Code"', 'monospace'], // Placeholder for mono font
        sans: ['Inter', 'sans-serif'], // Placeholder for sans font
      }
    },
  },
  plugins: [],
}
