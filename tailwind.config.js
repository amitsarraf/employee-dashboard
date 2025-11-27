/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
     colors: {
  primary: {
    50:  "#ffffff",
    100: "#f8f9fa",
    200: "#f1f3f5",
    300: "#e9ecef",
    400: "#dee2e6",
    500: "#ced4da",
    600: "#adb5bd",
    700: "#6c757d",
    800: "#495057",
    900: "#212529",
  },
}
    },
  },
  plugins: [],
}
