/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
          './app/**/*.{js,ts,jsx,tsx}',
          './components/**/*.{js,ts,jsx,tsx}',
        ],
    theme: {
          extend: {
                  colors: {
                            'dark': '#0a0e27',
                            'darker': '#050812',
                            'accent-purple': '#a855f7',
                            'accent-pink': '#ec4899',
                            'accent-cyan': '#06b6d4',
                  },
                  backgroundImage: {
                            'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                            'premium-dark': 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)',
                  },
                  boxShadow: {
                            'glow': '0 0 20px rgba(168, 85, 247, 0.3)',
                            'glow-pink': '0 0 20px rgba(236, 72, 153, 0.3)',
                  },
          },
    },
    plugins: [],
};
