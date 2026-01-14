/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                kesari: "#FF9933", // Saffron orange
                gulabi: "#FF69B4", // Pink (Gulal)
                haldi: "#FFD700", // Yellow (Turmeric/Haldi)
                offwhite: "#F8F8FF",
                earthy: "#8B4513",
                golden: "#DAA520",
                midnight: "#0F0518",
                deepblue: "#1a0b2e",
                night: "#0a0a0a",
                neonOrange: "#FF5F1F",
            },
            backgroundImage: {
                'dark-gradient': 'radial-gradient(circle at 50% 0%, #2a1b3d 0%, #0F0518 100%)',
                'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
            },
            fontFamily: {
                marathi: ["'Noto Sans Devanagari'", "sans-serif"],
                display: ["'Poppins'", "sans-serif"],
            }
        },
    },
    plugins: [],
}
