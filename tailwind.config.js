/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                accent: {
                    light: '#fde047', // yellow-300
                    DEFAULT: '#f97316', // orange-500
                    dark: '#ea580c', // orange-600
                }
            },
            animation: {
                "fade-in": "fadeIn 1s ease-out",
                "fade-in-up": "fadeInUp 1s ease-out"
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" }
                },
                fadeInUp: {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" }
                }
            }
        },
    },
    plugins: [],
}
