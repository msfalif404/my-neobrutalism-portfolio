/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'neo-cyan': '#06b6d4',
                'neo-green': '#22c55e',
                'neo-yellow': '#eab308',
                'neo-pink': '#f472b6',
                'zinc-950': '#09090b',
            },
            fontFamily: {
                mono: ['"Geist Mono"', 'monospace'],
            },
            boxShadow: {
                'brutal': '8px 8px 0px 0px',
                'brutal-lg': '16px 16px 0px 0px',
            },
            backgroundImage: {
                'grid-pattern': "radial-gradient(circle, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
            }
        },
    },
    plugins: [],
}
