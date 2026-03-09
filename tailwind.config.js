/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ['"Manrope"', "sans-serif"],
      },
      colors: {
        night: "#060b17",
        mist: "#c7ddff",
      },
      boxShadow: {
        glow: "0 0 40px rgba(81, 166, 255, 0.35)",
        card: "0 10px 35px rgba(0, 0, 0, 0.25)",
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(at 20% 20%, rgba(50,130,246,0.45), transparent 55%), radial-gradient(at 80% 0%, rgba(7,89,133,0.45), transparent 45%), radial-gradient(at 50% 100%, rgba(30,64,175,0.45), transparent 55%)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
    },
  },
  plugins: [],
};
